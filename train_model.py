import pandas as pd
import joblib

from sklearn.model_selection import train_test_split

from sklearn.pipeline import Pipeline

from sklearn.linear_model import LogisticRegression

from sklearn.metrics import accuracy_score

from preprocess import create_preprocessor


# Load dataset
data = pd.read_csv("../dataset/credit_data.csv")

# Input features
# Input features
X = data[[

    "LIMIT_BAL",
    "AGE",
    "PAY_0",
    "BILL_AMT1",
    "PAY_AMT1",
    "SEX",
    "EDUCATION",
    "MARRIAGE"
]]# Output
y = data["default.payment.next.month"]
# Create preprocessing object
preprocessor = create_preprocessor()

# Create ML pipeline
model = Pipeline(

    steps=[

        (
            "preprocessor",
            preprocessor
        ),

        (
            "classifier",
            LogisticRegression(max_iter=1000)
        )
    ]
)

# Split data
X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train model
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, predictions)

print("Accuracy:", accuracy)

# Save model
joblib.dump(model, "model.pkl")

print("Model saved!")