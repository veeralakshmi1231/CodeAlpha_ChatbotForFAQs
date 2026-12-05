# 🤖 SmartFAQ – AI-Powered College FAQ Chatbot

An intelligent College FAQ Chatbot developed using Python, Flask, Natural Language Processing (NLP), and Machine Learning techniques. SmartFAQ understands user questions and provides relevant answers using TF-IDF Vectorization and Cosine Similarity.

## 🌐 Live Demo

🚀 **Try the Chatbot:**  
https://codealpha-chatbotforfaqs-02ah.onrender.com

## 📌 Project Overview

SmartFAQ is designed to help students quickly find answers to common college-related questions through an interactive chatbot interface.

Instead of manually searching for information, users can ask questions and receive relevant answers instantly.

## ✨ Key Features

- 🤖 AI-powered FAQ chatbot.
- 📚 30 predefined Frequently Asked Questions.
- 🗂️ 8 FAQ categories.
- 🔍 NLP-based query processing.
- 🧠 TF-IDF Vectorization.
- 📊 Cosine Similarity for matching questions.
- 💬 Interactive chat interface.
- ⚡ Quick question suggestions.
- 🗃️ Chat history using Local Storage.
- 🧹 Clear Chat functionality.
- 📱 Responsive user interface.

## 🗂️ FAQ Categories

1. Admission
2. Academics
3. Fees & Scholarships
4. Campus Facilities
5. Placement & Careers
6. Examinations
7. Activities
8. Student Services

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework |
| NLTK | Natural Language Processing |
| Scikit-learn | Machine Learning |
| TF-IDF | Text vectorization |
| Cosine Similarity | Question matching |
| HTML | Web structure |
| CSS | UI styling |
| JavaScript | Frontend functionality |
| JSON | FAQ data storage |

## ⚙️ How It Works

1. The user enters a question.
2. The chatbot preprocesses the input text.
3. TF-IDF converts text into numerical vectors.
4. Cosine Similarity compares the user's query with stored FAQ questions.
5. The most relevant matching answer is returned.
6. If no suitable match is found, the chatbot provides a fallback response.

## 📁 Project Structure

```text
CodeAlpha_ChatbotForFAQs/
│
├── app.py
├── chatbot.py
├── faqs.json
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/veeralakshmi1231/CodeAlpha_ChatbotForFAQs.git
```

### 2. Navigate to the Project Folder

```bash
cd CodeAlpha_ChatbotForFAQs
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open in Browser

```text
http://127.0.0.1:5000
```

## 🚀 Deployment

The application is deployed using **Render**.

**Live Application:**  
https://codealpha-chatbotforfaqs-02ah.onrender.com

## 🎯 Project Objective

The main objective of this project is to demonstrate how Natural Language Processing and Machine Learning techniques can be used to develop an intelligent FAQ chatbot that improves access to college-related information.

## 👩‍💻 Developer

**Veeralakshmi Prabhakaran**

GitHub:  
https://github.com/veeralakshmi1231

## 🏆 Internship Project

Developed as part of the **CodeAlpha Artificial Intelligence Internship**.

---

⭐ If you find this project interesting, consider giving the repository a star!
