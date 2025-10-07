# Sales Predict 🚀📊

Welcome to **Sales Predict**! A Flask-based web app for processing sales data, generating forecasts, and calculating total quantities. Deployed at [https://sale-predication-model.onrender.com](https://sale-predication-model.onrender.com). Supports multiple file formats with a user-friendly interface for data analysis and predictions. 🎉

## Overview 📋

- **Upload Data**: Supports Excel, CSV, JSON, XML, SQL, TXT 📂
- **Quantity Calculation**: Totals for a company in a date range 📈
- **Forecasting**: Daily, Weekly, or Monthly predictions using Random Forest 🧠
- **Web Interface**: Interactive UI for data upload and results 🌐
- **Tech Stack**: Python, Flask, Pandas, Scikit-learn, with robust error handling 💻

Deployed on Render.com for free, accessible at [https://sale-predication-model.onrender.com](https://sale-predication-model.onrender.com).

## Features 🛠️

- 📥 **File Upload**: Supports `.xlsx`, `.csv`, `.json`, `.xml`, `.sql`, `.txt` with validation
- 🧹 **Data Processing**: Cleans and preprocesses data
- 📊 **Quantity Calculation**: Sums quantities for a company and date range
- 🔮 **Forecasting**: Predicts sales (Daily, Weekly, Monthly) using Random Forest
- 🌍 **Web UI**: Drag-and-drop upload, company selection, and result tables
- 🔍 **Error Handling**: Detailed logs and user-friendly error messages

## Project Structure 📁

```
sale-predication-model
├── data
│   ├── input      # Uploaded data
│   └── output     # Generated Excel files
├── static         # CSS, JS files
├── templates      # HTML templates
├── app.py         # Flask app (renamed from main.py)
├── data_processing.py  # Data processing & forecasting
├── requirements.txt    # Dependencies
├── Procfile       # Render deployment config
└── README.md      # This file
```

## Setup Locally 🖥️

### Prerequisites
- Python 3.8+ 🐍
- pip 📦
- Git 🗃️

### Installation
1. Clone the repo:
   ```bash
   git clone https://github.com/CodingSuru/sale-predication-model.git
   cd sale-predication-model
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Create directories:
   ```bash
   mkdir -p data/input data/output
   ```
4. Run the app:
   ```bash
   python app.py
   ```
5. Access at `http://localhost:5000` 🌐

## Deployment on Render.com ☁️

1. **Push to Private GitHub Repo**:
   - Ensure repo is private at `https://github.com/CodingSuru/sale-predication-model`.
   - Add `Procfile`: `web: gunicorn app:app`.
   - Ensure `requirements.txt` includes:
     ```text
     flask
     pandas
     scikit-learn
     numpy
     sqlparse
     openpyxl
     gunicorn
     ```
   - Push code: `git add .`, `git commit -m "Deploy"`, `git push origin main`.

2. **Render Setup**:
   - Sign up at [render.com](https://render.com) (free tier).
   - Create Web Service, connect private GitHub repo.
   - Configure:
     - Environment: Python
     - Build: `pip install -r requirements.txt`
     - Start: `gunicorn app:app`
     - Plan: Free
   - Deploy and access at [https://sale-predication-model.onrender.com](https://sale-predication-model.onrender.com).

## Usage 🚀

- **Web Interface**: Visit [https://sale-predication-model.onrender.com](https://sale-predication-model.onrender.com) to upload files, select companies, and view results. 🖱️
- **API Endpoints**:
  - `POST /upload_dotnet_data`: Upload data files 📤
  - `GET/POST /get_quantity`: Get total quantity 📊
  - `GET/POST /forecast`: Generate forecasts 🔮
  - `GET/POST /get_companies`: List companies 🏢
- **Example API Request**:
  ```bash
  curl -X POST -F "file=@data.xlsx" https://sale-predication-model.onrender.com/upload_dotnet_data
  ```

## Data Requirements 📝

- **Company Name**: e.g., "Acme Corp" 🏢
- **Date**: e.g., DD-MM-YYYY 📅
- **Quantity**: Numeric value 📦
- **Item**: Optional, defaults to "DefaultItem" 🛒
- Case-insensitive column names supported.

## Debugging 🐛

- **Logs**: Check console or Render logs for debug messages 📜
- **Errors**: JSON responses for invalid inputs ⚠️
- **Paths**: Ensure `data/input` and `data/output` are writable 🗂️

## Future Improvements 🔮

- 📄 Support more file formats
- 🧠 Enhance forecasting model
- 📉 Add interactive charts
- 🔒 Implement authentication

## License 📜

MIT License. See [LICENSE](LICENSE) for details.

## Contributing 🙌

Submit pull requests or open issues for bugs/features on [GitHub](https://github.com/CodingSuru/sale-predication-model).

## Contact 📩

Email: suruswork395@gmail.com

Happy forecasting! 🎉
