import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LogisticRegression

# FEATURES: Information about historical movies
X_train = pd.DataFrame({
    "popular":        [0, 0, 1, 1] * 4,
    "favorite_genre": [0, 1, 0, 1] * 4
})

# LABELS: Did the customer actually like each movie?
y_train = [0, 1, 1, 1] * 3 + [1, 0, 1, 1]

# Train the model to learn weights and bias
model = LogisticRegression()
model.fit(X_train, y_train)

print("Weights:", model.coef_.round(2))
print("Bias:", model.intercept_.round(2))

# Four unseen movies waiting to be ranked
X_test = pd.DataFrame({
    "popular":        [0, 0, 1, 1],
    "favorite_genre": [0, 1, 0, 1]
})

movies = ["Indie Drama", "New Supernatural",
          "Popular Comedy", "Popular Supernatural"]

# Predict the probability of liking each movie
scores = model.predict_proba(X_test)[:, 1] * 100

# Visualize which movies should be recommended first
ax = pd.Series(scores, index=movies).sort_values().plot.barh()
ax.bar_label(ax.containers[0], fmt="%.1f%%")
plt.xlim(0, 110)
plt.title("Netflix - Predicted Customer Preference")
plt.xlabel("Probability of liking the movie (%)")
plt.show()
