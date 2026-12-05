import json
import re
import nltk

from nltk.corpus import stopwords
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Download NLTK stopwords
nltk.download('stopwords', quiet=True)

# Load FAQ dataset
with open("faqs.json", "r", encoding="utf-8") as file:
    faqs = json.load(file)

# Get English stopwords
stop_words = set(stopwords.words("english"))

# Text preprocessing
def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)

    words = text.split()

    words = [
        word for word in words
        if word not in stop_words
    ]

    return " ".join(words)


# Prepare FAQ questions
questions = [
    preprocess_text(faq["question"])
    for faq in faqs
]

# TF-IDF Vectorization
vectorizer = TfidfVectorizer()

faq_vectors = vectorizer.fit_transform(questions)


# Find the best matching answer
def get_response(user_question):

    processed_question = preprocess_text(user_question)

    if not processed_question.strip():
        return "Please enter a valid question."

    user_vector = vectorizer.transform([processed_question])

    similarity_scores = cosine_similarity(
        user_vector,
        faq_vectors
    )

    best_match_index = similarity_scores.argmax()

    best_score = similarity_scores[0][best_match_index]

    if best_score < 0.15:
        return "Sorry! I couldn't understand your question. Please try asking differently."

    return faqs[best_match_index]["answer"]