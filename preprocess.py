from sklearn.compose import ColumnTransformer

from sklearn.preprocessing import StandardScaler

from sklearn.pipeline import Pipeline


def create_preprocessor():

    # Numerical columns
    numerical_features = [

        "LIMIT_BAL",

        "AGE",

        "PAY_0",

        "BILL_AMT1",

        "PAY_AMT1"
    ]

    # Categorical columns
    categorical_features = [

        "SEX",

        "EDUCATION",

        "MARRIAGE"
    ]

    # Numerical transformer
    numerical_transformer = Pipeline(

        steps=[

            (
                "scaler",
                StandardScaler()
            )
        ]
    )

    # Final preprocessor
    preprocessor = ColumnTransformer(

        transformers=[

            (
                "num",
                numerical_transformer,
                numerical_features
            )
        ],

        remainder="passthrough"
    )

    return preprocessor