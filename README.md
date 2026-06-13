# credit-defaulter-predictor
## Overview
Credit Defaulter Predictor is a Machine Learning-based web application that predicts whether a customer is likely to default on a loan based on financial and personal information. The application provides a simple and user-friendly interface for entering customer details and receiving real-time predictions.

## Features
- Predicts loan default risk using Machine Learning
- User-friendly web interface
- Real-time prediction results
- Responsive design
- Easy-to-use input form
- Flask-based backend

## Technologies Used
- Python
- Flask
- HTML
- CSS
- JavaScript
- Pandas
- NumPy
- Scikit-Learn

## Project Structure

Credit-Defaulter-Predictor/

├── app.py

├── model.pkl

├── requirements.txt

├── README.md

├── templates/

│ └── index.html

├── static/

│ ├── style.css

│ └── script.js

└── dataset/

└── credit_data.csv

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Credit-Defaulter-Predictor.git
cd Credit-Defaulter-Predictor
```

### 2. Create a Virtual Environment (Optional)

```bash
python -m venv venv
```

### 3. Activate the Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

### 4. Install Required Dependencies

```bash
pip install -r requirements.txt
```

## Running the Application

```bash
python app.py
```

After running the application, open your browser and visit:

```text
http://127.0.0.1:5000
```

## Input Parameters

The model may use the following customer details:

- Age
- Annual Income
- Loan Amount
- Credit Score
- Employment Status
- Existing Debt
- Loan Duration

## Output

The application predicts:

- Defaulter
- Non-Defaulter

## Machine Learning Workflow

1. Data Collection
2. Data Cleaning and Preprocessing
3. Feature Selection
4. Model Training
5. Model Evaluation
6. Model Deployment using Flask
7. Prediction through Web Interface

## Dataset

The dataset contains customer financial and loan-related information used to train the Machine Learning model for default prediction.

## Future Improvements

- Advanced Machine Learning models
- User Authentication System
- Database Integration
- Prediction History Tracking
- Interactive Dashboard
- Cloud Deployment
- API Support

## Screenshots

Add screenshots of your application here.

Example:

- Home Page
- Prediction Form
- Prediction Result Page

## Author

**Harsh Kumar Pal**

B.Tech (Computer Science Engineering)

## License

This project is developed for educational and learning purposes.

## Contributing

Contributions, suggestions, and improvements are welcome. Feel free to fork the repository and submit a pull request.

## Contact

For any queries or suggestions, feel free to connect through GitHub.

⭐ If you found this project useful, please consider giving it a star.
