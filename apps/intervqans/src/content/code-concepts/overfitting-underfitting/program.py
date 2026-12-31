import pandas as pd
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeClassifier

# January–June: 16 movies the customer already watched
X_train = pd.DataFrame({
    "popular":        [0, 0, 1, 1] * 4,
    "favorite_genre": [0, 1, 0, 1] * 4,
    "movie_id":       range(101, 117)
})

# Did the customer actually like these movies?
y_train = [0, 1, 1, 1] * 3 + [1, 0, 1, 1]

# July: Four new movies (unseen data)
X_test = pd.DataFrame({
    "popular":        [0, 0, 1, 1],
    "favorite_genre": [0, 1, 0, 1],
    "movie_id":       [117, 118, 119, 120]
})

y_test = [0, 1, 1, 1]  # Actual July customer feedback

results = []

# Train three models with different complexities
for name, depth in [("Underfitting", 1),
                    ("Good Fit", 2),
                    ("Overfitting", None)]:

    model = DecisionTreeClassifier(max_depth=depth, random_state=42)
    model.fit(X_train, y_train)

    train_error = (1 - model.score(X_train, y_train)) * 100
    test_error = (1 - model.score(X_test, y_test)) * 100

    results.append([name, train_error, test_error])


# All three models finished training. Now create the chart.
df = pd.DataFrame(results, columns=["Model", "Train Error", "Test Error"])

ax = df.plot.bar(x="Model", rot=0, figsize=(12, 5))

ax.legend(["16 Historical Movies (Jan-Jun)",
           "4 Unseen Movies (July)"])

# Show how many movie predictions were actually wrong
ax.bar_label(ax.containers[0],
             labels=["4/16 wrong", "2/16 wrong", "0/16 wrong"])

ax.bar_label(ax.containers[1],
             labels=["1/4 wrong", "0/4 wrong", "2/4 wrong"])

# Explain what each model learned
plt.xticks([0, 1, 2], [
    "Underfitting\nPopularity only",
    "Good Fit\nLearns your preferences",
    "Overfitting\nLearns historical noise"
], rotation=0)

plt.ylim(0, 65)
plt.title("Netflix - How Many Movie Predictions Were Wrong?")
plt.ylabel("Wrong Predictions (%)")
plt.tight_layout()
plt.show()
