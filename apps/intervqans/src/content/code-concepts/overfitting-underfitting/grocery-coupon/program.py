# STORY: a grocery store wants to predict: will this shopper USE the coupon we send?
# (Practice data made by code, not real customers.)

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

# ---------- STEP 1: MAKE THE DATA ----------
# WHAT: 600 shoppers, 2 facts about each one
rng = np.random.default_rng(42)          # WHY 42: same "random" data on every run
df = pd.DataFrame({
    "visits": rng.uniform(1, 12, 600),   # store visits per month
    "spend":  rng.uniform(10, 150, 600), # dollars spent per visit
})

# THE REAL PATTERN: regular shoppers with small-to-medium bills use coupons
df["used_coupon"] = ((df["visits"] > 5) & (df["spend"] < 100)).astype(int)

# THE NOISE: 15% of shoppers do the opposite (forgot it, lucky day, etc.)
# WHY: real people are never 100% predictable
surprise = rng.random(600) < 0.15
df.loc[surprise, "used_coupon"] = 1 - df.loc[surprise, "used_coupon"]

print(df.head().round(1), "\n")          # HOW it looks: first 5 shoppers

# ---------- STEP 2: SPLIT THE DATA ----------
# WHY: we must test on shoppers the model has NEVER seen
X = df[["visits", "spend"]]              # the clues
y = df["used_coupon"]                    # the answer (1 = used, 0 = did not)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42)  # 70% practice quiz, 30% final exam

# ---------- STEP 3: TRAIN 3 MODELS ----------
# depth = how many yes/no questions the tree can ask in a row
# WHY 2 is a good fit: the real pattern has 2 rules (visits > 5, spend < 100)
models, rows = {}, []
for name, depth in [("Underfit", 1), ("Good fit", 2), ("Overfit", None)]:
    m = DecisionTreeClassifier(max_depth=depth, random_state=42)
    m.fit(X_train, y_train)              # study the practice quiz
    train = m.score(X_train, y_train) * 100
    test  = m.score(X_test, y_test) * 100
    models[name] = m
    rows.append([name, train, test, train - test])

result = pd.DataFrame(rows, columns=["model", "train %", "test %", "gap"])
print(result.round(1).to_string(index=False))

# ---------- STEP 4: CHART 1 - WHAT DID EACH MODEL LEARN? ----------
# Shaded area = where the model says "will use the coupon"
gx, gy = np.meshgrid(np.linspace(1, 12, 300), np.linspace(10, 150, 300))
grid = pd.DataFrame({"visits": gx.ravel(), "spend": gy.ravel()})

fig, axes = plt.subplots(1, 3, figsize=(15, 4.8), sharey=True)
for ax, (name, m) in zip(axes, models.items()):
    ax.contourf(gx, gy, m.predict(grid).reshape(gx.shape),
                levels=[-0.5, 0.5, 1.5], colors=["white", "#cde2fb"])
    for value, color, marker, label in [(1, "#2a78d6", "o", "Used coupon"),
                                        (0, "#eb6834", "x", "Did not use")]:
        pts = X_train[y_train == value]
        ax.scatter(pts["visits"], pts["spend"], c=color, marker=marker, s=22, label=label)
    r = result[result["model"] == name].iloc[0]
    ax.set_title(f"{name}: train {r['train %']:.0f}%, test {r['test %']:.0f}%")
    ax.set_xlabel("Visits per month")
axes[0].set_ylabel("Spend per visit ($)")
fig.legend(*axes[0].get_legend_handles_labels(), loc="lower center", ncol=2, frameon=False)
fig.tight_layout(rect=(0, 0.07, 1, 1))
plt.show()

# ---------- STEP 5: CHART 2 - WHEN DOES MEMORIZING START? ----------
depths = list(range(1, 16))
train_s, test_s = [], []
for d in depths:
    m = DecisionTreeClassifier(max_depth=d, random_state=42).fit(X_train, y_train)
    train_s.append(m.score(X_train, y_train) * 100)
    test_s.append(m.score(X_test, y_test) * 100)

plt.figure(figsize=(8, 4.5))
plt.plot(depths, train_s, color="#2a78d6", lw=2, marker="o", label="Train (practice quiz)")
plt.plot(depths, test_s, color="#eb6834", lw=2, marker="s", label="Test (final exam)")
plt.fill_between(depths, train_s, test_s, color="gray", alpha=0.12)  # this area IS the gap
plt.title("Deeper tree: train keeps rising, test does not")
plt.xlabel("Tree depth (how complex the model is)")
plt.ylabel("Accuracy (%)")
plt.grid(alpha=0.2)
plt.legend(frameon=False)
plt.show()
