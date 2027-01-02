import torch
from torch import nn
torch.manual_seed(42)

# Simulated gateway logs: 50,000 requests
n = 50_000
retrieval_score = torch.rand(n) * 0.6 + 0.4
prompt_tokens_k = torch.rand(n) * 4                  # in thousands
tool_calls      = torch.randint(0, 4, (n,)).float()
multi_intent    = (torch.rand(n) < 0.25).float()

# 1. FEATURES: known before calling any LLM
X = torch.stack([retrieval_score, prompt_tokens_k, tool_calls, multi_intent], dim=1)

# 2. LABEL: did the small model fail evaluation? (simulated)
true_logit = -6*retrieval_score + 0.5*prompt_tokens_k + 0.9*tool_calls + 1.5*multi_intent + 0.5
y = torch.bernoulli(torch.sigmoid(true_logit))
X_train, X_test, y_train, y_test = X[:40_000], X[40_000:], y[:40_000], y[40_000:]

# 3. WEIGHTS and BIAS: start random, then get learned
router = nn.Linear(4, 1)
print("Before:", router.weight.data, router.bias.data)

loss_fn = nn.BCEWithLogitsLoss()    # penalizes wrong yes/no predictions
opt = torch.optim.Adam(router.parameters(), lr=0.05)
for _ in range(2000):
    opt.zero_grad()
    loss = loss_fn(router(X_train).squeeze(), y_train)
    loss.backward()
    opt.step()
print("After :", router.weight.data, router.bias.data)

# 4. ROUTE unseen requests: large model if failure risk > 30%
with torch.no_grad():
    print("Test loss:", loss_fn(router(X_test).squeeze(), y_test).item())
    to_large = torch.sigmoid(router(X_test).squeeze()) > 0.30
    cost = torch.where(to_large, 0.030, 0.002).mean().item() * 1_000_000
    bad = ((y_test == 1) & ~to_large).float().mean().item() * 100
    print(f"Cost per 1M: ${cost:,.0f} | Bad answers: {bad:.1f}%")
