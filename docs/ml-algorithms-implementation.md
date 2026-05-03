# Machine Learning Algorithms Implementation - AyurRecommend Pro

## 🧠 Detailed Algorithm Implementations

### **1. Multi-Criteria Decision Analysis (MCDA) - Primary Recommendation Engine**

**Algorithm Purpose**: Core recommendation system combining multiple factors
**Why We Use It**: Transparent, explainable, and incorporates domain expertise

#### **Mathematical Foundation**
```python
import numpy as np
from typing import List, Dict, Tuple

class MCDARecommendationEngine:
    def __init__(self):
        # Weight matrix for different criteria
        self.weights = {
            'direct_symptom_match': 0.40,      # 40% weight
            'indication_match': 0.25,          # 25% weight
            'prakriti_compatibility': 0.15,    # 15% weight
            'severity_match': 0.10,            # 10% weight
            'seasonal_appropriateness': 0.05,  # 5% weight
            'age_appropriateness': 0.05        # 5% weight
        }
    
    def calculate_recommendation_score(self, medicine: Dict, user_profile: Dict) -> float:
        """
        Calculate weighted score for medicine recommendation
        
        Score = Σ(weight_i × criterion_score_i)
        """
        scores = {}
        
        # 1. Direct Symptom Matching Score
        scores['direct_symptom_match'] = self._calculate_symptom_match(
            medicine['symptoms'], 
            user_profile['symptoms']
        )
        
        # 2. Indication Matching Score
        scores['indication_match'] = self._calculate_indication_match(
            medicine['indications'], 
            user_profile['symptoms']
        )
        
        # 3. Prakriti Compatibility Score
        scores['prakriti_compatibility'] = self._calculate_prakriti_match(
            medicine['suitable_prakriti'], 
            user_profile['prakriti']
        )
        
        # 4. Severity Matching Score
        scores['severity_match'] = self._calculate_severity_match(
            medicine['severity'], 
            user_profile['severity']
        )
        
        # 5. Seasonal Appropriateness Score
        scores['seasonal_appropriateness'] = self._calculate_seasonal_score(
            medicine, 
            user_profile['current_season']
        )
        
        # 6. Age Appropriateness Score
        scores['age_appropriateness'] = self._calculate_age_score(
            medicine['age_restrictions'], 
            user_profile['age']
        )
        
        # Calculate weighted final score
        final_score = sum(
            self.weights[criterion] * scores[criterion] 
            for criterion in scores
        )
        
        return final_score, scores
    
    def _calculate_symptom_match(self, medicine_symptoms: List[str], 
                                user_symptoms: List[str]) -> float:
        """
        Jaccard Similarity for direct symptom matching
        Score = |intersection| / |union|
        """
        medicine_set = set(s.lower() for s in medicine_symptoms)
        user_set = set(s.lower() for s in user_symptoms)
        
        intersection = len(medicine_set.intersection(user_set))
        union = len(medicine_set.union(user_set))
        
        return intersection / union if union > 0 else 0
    
    def _calculate_indication_match(self, medicine_indications: List[str], 
                                   user_symptoms: List[str]) -> float:
        """
        Fuzzy string matching for indication-symptom correlation
        """
        from difflib import SequenceMatcher
        
        max_similarity = 0
        for indication in medicine_indications:
            for symptom in user_symptoms:
                similarity = SequenceMatcher(
                    None, 
                    indication.lower(), 
                    symptom.lower()
                ).ratio()
                max_similarity = max(max_similarity, similarity)
        
        return max_similarity
```

### **2. Collaborative Filtering with Matrix Factorization**

**Algorithm Purpose**: Learn from user feedback and similar user patterns
**Why We Use It**: Discovers hidden patterns and improves over time

#### **Implementation**
```python
import numpy as np
from scipy.sparse import csr_matrix
from sklearn.decomposition import TruncatedSVD

class CollaborativeFilteringEngine:
    def __init__(self, n_components=50, random_state=42):
        self.n_components = n_components
        self.svd = TruncatedSVD(n_components=n_components, random_state=random_state)
        self.user_medicine_matrix = None
        self.user_factors = None
        self.medicine_factors = None
        self.user_index = {}
        self.medicine_index = {}
    
    def fit(self, user_medicine_interactions: List[Dict]):
        """
        Train collaborative filtering model
        
        Input: List of {user_id, medicine_id, rating, effectiveness}
        """
        # Create user-medicine interaction matrix
        self.user_medicine_matrix = self._create_interaction_matrix(
            user_medicine_interactions
        )
        
        # Apply SVD for matrix factorization
        self.user_factors = self.svd.fit_transform(self.user_medicine_matrix)
        self.medicine_factors = self.svd.components_.T
        
        return self
    
    def predict_user_medicine_affinity(self, user_id: str, medicine_id: str) -> float:
        """
        Predict how likely a user is to benefit from a medicine
        """
        if user_id not in self.user_index or medicine_id not in self.medicine_index:
            return 0.0
        
        user_idx = self.user_index[user_id]
        medicine_idx = self.medicine_index[medicine_id]
        
        # Dot product of user and medicine latent factors
        predicted_rating = np.dot(
            self.user_factors[user_idx], 
            self.medicine_factors[medicine_idx]
        )
        
        return max(0, min(5, predicted_rating))  # Clamp between 0-5
    
    def find_similar_users(self, user_id: str, top_k: int = 10) -> List[Tuple[str, float]]:
        """
        Find users with similar preferences using cosine similarity
        """
        if user_id not in self.user_index:
            return []
        
        user_idx = self.user_index[user_id]
        user_vector = self.user_factors[user_idx]
        
        # Calculate cosine similarity with all other users
        similarities = np.dot(self.user_factors, user_vector) / (
            np.linalg.norm(self.user_factors, axis=1) * np.linalg.norm(user_vector)
        )
        
        # Get top-k similar users
        similar_indices = np.argsort(similarities)[::-1][1:top_k+1]
        
        return [
            (list(self.user_index.keys())[idx], similarities[idx])
            for idx in similar_indices
        ]
```

### **3. Natural Language Processing for Symptom Analysis**

**Algorithm Purpose**: Intelligent symptom matching and search
**Why We Use It**: Handles natural language variations in symptom descriptions

#### **Implementation**
```python
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.cluster import KMeans
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer

class SymptomNLPProcessor:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(
            max_features=1000,
            ngram_range=(1, 3),
            stop_words='english',
            lowercase=True,
            token_pattern=r'\b[a-zA-Z]{2,}\b'
        )
        self.stemmer = PorterStemmer()
        self.symptom_vectors = None
        self.symptom_clusters = None
        self.cluster_model = KMeans(n_clusters=20, random_state=42)
    
    def preprocess_text(self, text: str) -> str:
        """
        Clean and preprocess symptom descriptions
        """
        # Convert to lowercase
        text = text.lower()
        
        # Remove special characters
        import re
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        
        # Tokenize and stem
        tokens = text.split()
        stemmed_tokens = [self.stemmer.stem(token) for token in tokens]
        
        return ' '.join(stemmed_tokens)
    
    def fit(self, symptom_descriptions: List[str]):
        """
        Train NLP model on symptom descriptions
        """
        # Preprocess all descriptions
        processed_descriptions = [
            self.preprocess_text(desc) for desc in symptom_descriptions
        ]
        
        # Create TF-IDF vectors
        self.symptom_vectors = self.vectorizer.fit_transform(processed_descriptions)
        
        # Cluster similar symptoms
        self.symptom_clusters = self.cluster_model.fit_predict(
            self.symptom_vectors.toarray()
        )
        
        return self
    
    def find_similar_symptoms(self, user_input: str, top_k: int = 5) -> List[Tuple[int, float]]:
        """
        Find symptoms similar to user input using cosine similarity
        """
        # Preprocess user input
        processed_input = self.preprocess_text(user_input)
        
        # Convert to TF-IDF vector
        user_vector = self.vectorizer.transform([processed_input])
        
        # Calculate similarities
        similarities = cosine_similarity(user_vector, self.symptom_vectors).flatten()
        
        # Get top-k similar symptoms
        top_indices = np.argsort(similarities)[::-1][:top_k]
        
        return [(idx, similarities[idx]) for idx in top_indices if similarities[idx] > 0.1]
    
    def extract_symptom_entities(self, text: str) -> List[str]:
        """
        Extract symptom entities from free text using NER
        """
        # Simple rule-based entity extraction
        symptom_keywords = [
            'pain', 'ache', 'fever', 'cough', 'cold', 'headache',
            'nausea', 'vomiting', 'diarrhea', 'constipation',
            'fatigue', 'weakness', 'dizziness', 'anxiety', 'stress'
        ]
        
        extracted_symptoms = []
        text_lower = text.lower()
        
        for keyword in symptom_keywords:
            if keyword in text_lower:
                extracted_symptoms.append(keyword)
        
        return extracted_symptoms
```

### **4. Decision Tree for Safety and Age Verification**

**Algorithm Purpose**: Ensure safe medicine recommendations based on age and conditions
**Why We Use It**: Interpretable rules for medical safety compliance

#### **Implementation**
```python
from sklearn.tree import DecisionTreeClassifier
import pandas as pd

class SafetyDecisionTree:
    def __init__(self):
        self.safety_tree = DecisionTreeClassifier(
            criterion='gini',
            max_depth=10,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42
        )
        self.feature_names = [
            'age', 'is_pregnant', 'is_breastfeeding', 
            'has_diabetes', 'has_hypertension', 'has_kidney_disease',
            'medicine_category_encoded', 'medicine_strength_encoded'
        ]
    
    def create_safety_dataset(self) -> pd.DataFrame:
        """
        Create training dataset for safety classification
        """
        # Sample safety data (in practice, this would be much larger)
        safety_data = [
            # [age, pregnant, breastfeeding, diabetes, hypertension, kidney, med_cat, med_str, safe]
            [25, 1, 0, 0, 0, 0, 1, 1, 0],  # Pregnant woman - not safe for certain medicines
            [35, 0, 1, 0, 0, 0, 1, 1, 1],  # Breastfeeding - safe for mild medicines
            [70, 0, 0, 1, 1, 0, 2, 2, 0],  # Elderly with diabetes - not safe for strong medicines
            [45, 0, 0, 0, 0, 0, 1, 1, 1],  # Healthy adult - safe
            [8, 0, 0, 0, 0, 0, 1, 2, 0],   # Child - not safe for strong medicines
            # ... more training data
        ]
        
        df = pd.DataFrame(safety_data, columns=self.feature_names + ['is_safe'])
        return df
    
    def train(self):
        """
        Train the safety decision tree
        """
        # Create training dataset
        training_data = self.create_safety_dataset()
        
        X = training_data[self.feature_names]
        y = training_data['is_safe']
        
        # Train the decision tree
        self.safety_tree.fit(X, y)
        
        return self
    
    def is_medicine_safe(self, user_profile: Dict, medicine: Dict) -> Tuple[bool, str, float]:
        """
        Determine if medicine is safe for user
        
        Returns: (is_safe, reason, confidence)
        """
        # Encode user profile and medicine features
        features = self._encode_features(user_profile, medicine)
        
        # Predict safety
        is_safe = self.safety_tree.predict([features])[0]
        confidence = max(self.safety_tree.predict_proba([features])[0])
        
        # Get explanation
        reason = self._get_safety_explanation(features, is_safe)
        
        return bool(is_safe), reason, confidence
    
    def _encode_features(self, user_profile: Dict, medicine: Dict) -> List[float]:
        """
        Encode user and medicine features for the decision tree
        """
        # Medicine category encoding
        category_encoding = {
            'digestive': 1, 'respiratory': 2, 'cardiac': 3,
            'neurological': 4, 'reproductive': 5
        }
        
        # Medicine strength encoding
        strength_encoding = {'mild': 1, 'moderate': 2, 'severe': 3}
        
        features = [
            user_profile.get('age', 30),
            1 if user_profile.get('is_pregnant', False) else 0,
            1 if user_profile.get('is_breastfeeding', False) else 0,
            1 if 'diabetes' in user_profile.get('medical_conditions', []) else 0,
            1 if 'hypertension' in user_profile.get('medical_conditions', []) else 0,
            1 if 'kidney_disease' in user_profile.get('medical_conditions', []) else 0,
            category_encoding.get(medicine.get('category', '').lower(), 0),
            strength_encoding.get(medicine.get('severity', '').lower(), 1)
        ]
        
        return features
    
    def _get_safety_explanation(self, features: List[float], is_safe: bool) -> str:
        """
        Generate human-readable explanation for safety decision
        """
        age = features[0]
        is_pregnant = features[1]
        is_breastfeeding = features[2]
        
        if not is_safe:
            if is_pregnant:
                return "Not recommended during pregnancy"
            elif age < 12:
                return "Not suitable for children under 12"
            elif age > 70 and features[3]:  # Elderly with diabetes
                return "Requires medical supervision for elderly patients with diabetes"
            else:
                return "May not be suitable based on your health profile"
        else:
            return "Safe for your profile"
```

### **5. Clustering for Prakriti Analysis**

**Algorithm Purpose**: Determine constitutional types from questionnaire responses
**Why We Use It**: Groups similar constitutional patterns automatically

#### **Implementation**
```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

class PrakritiClusteringAnalyzer:
    def __init__(self):
        self.scaler = StandardScaler()
        self.pca = PCA(n_components=8)
        self.kmeans = KMeans(n_clusters=7, random_state=42)  # 7 constitutional types
        self.constitutional_types = [
            'vata', 'pitta', 'kapha', 
            'vata_pitta', 'pitta_kapha', 'vata_kapha', 
            'tridoshic'
        ]
    
    def extract_features(self, questionnaire_responses: List[Dict]) -> np.ndarray:
        """
        Extract numerical features from prakriti questionnaire responses
        """
        features = []
        
        for response in questionnaire_responses:
            # Convert responses to numerical features
            feature_vector = []
            
            # Physical characteristics (questions 1-3)
            physical_scores = self._calculate_dosha_scores(response['physical_responses'])
            feature_vector.extend(physical_scores)
            
            # Physiological characteristics (questions 4-6)
            physio_scores = self._calculate_dosha_scores(response['physiological_responses'])
            feature_vector.extend(physio_scores)
            
            # Mental characteristics (questions 7-8)
            mental_scores = self._calculate_dosha_scores(response['mental_responses'])
            feature_vector.extend(mental_scores)
            
            # Additional derived features
            feature_vector.append(sum(physical_scores))  # Total physical score
            feature_vector.append(np.std(physical_scores))  # Physical variability
            
            features.append(feature_vector)
        
        return np.array(features)
    
    def _calculate_dosha_scores(self, responses: List[int]) -> List[float]:
        """
        Calculate Vata, Pitta, Kapha scores from responses
        """
        # Each response corresponds to a dosha (0=Vata, 1=Pitta, 2=Kapha)
        dosha_counts = [0, 0, 0]
        
        for response in responses:
            if 0 <= response <= 2:
                dosha_counts[response] += 1
        
        # Normalize to percentages
        total = sum(dosha_counts)
        if total > 0:
            return [count / total for count in dosha_counts]
        else:
            return [0.33, 0.33, 0.34]  # Default balanced
    
    def fit(self, questionnaire_data: List[Dict]):
        """
        Train the clustering model on questionnaire data
        """
        # Extract features
        features = self.extract_features(questionnaire_data)
        
        # Standardize features
        features_scaled = self.scaler.fit_transform(features)
        
        # Apply PCA for dimensionality reduction
        features_pca = self.pca.fit_transform(features_scaled)
        
        # Fit K-means clustering
        self.kmeans.fit(features_pca)
        
        return self
    
    def predict_prakriti(self, questionnaire_response: Dict) -> Dict:
        """
        Predict constitutional type for a single user
        """
        # Extract features for single response
        features = self.extract_features([questionnaire_response])
        
        # Transform features
        features_scaled = self.scaler.transform(features)
        features_pca = self.pca.transform(features_scaled)
        
        # Predict cluster
        cluster = self.kmeans.predict(features_pca)[0]
        
        # Map cluster to constitutional type
        constitutional_type = self.constitutional_types[cluster]
        
        # Calculate confidence based on distance to cluster center
        distances = self.kmeans.transform(features_pca)[0]
        confidence = 1 / (1 + distances[cluster])  # Inverse distance
        
        # Calculate individual dosha percentages
        dosha_scores = self._calculate_detailed_dosha_scores(questionnaire_response)
        
        return {
            'primary_type': constitutional_type,
            'confidence': confidence,
            'dosha_percentages': dosha_scores,
            'cluster_id': cluster
        }
    
    def _calculate_detailed_dosha_scores(self, response: Dict) -> Dict:
        """
        Calculate detailed dosha percentages from all responses
        """
        all_responses = (
            response.get('physical_responses', []) +
            response.get('physiological_responses', []) +
            response.get('mental_responses', [])
        )
        
        dosha_counts = [0, 0, 0]  # Vata, Pitta, Kapha
        
        for resp in all_responses:
            if 0 <= resp <= 2:
                dosha_counts[resp] += 1
        
        total = sum(dosha_counts)
        if total > 0:
            return {
                'vata': round((dosha_counts[0] / total) * 100, 1),
                'pitta': round((dosha_counts[1] / total) * 100, 1),
                'kapha': round((dosha_counts[2] / total) * 100, 1)
            }
        else:
            return {'vata': 33.3, 'pitta': 33.3, 'kapha': 33.4}
```

## 🔄 Algorithm Integration Pipeline

### **Ensemble Recommendation System**
```python
class EnsembleRecommendationSystem:
    def __init__(self):
        self.mcda_engine = MCDARecommendationEngine()
        self.collaborative_filter = CollaborativeFilteringEngine()
        self.nlp_processor = SymptomNLPProcessor()
        self.safety_tree = SafetyDecisionTree()
        self.prakriti_analyzer = PrakritiClusteringAnalyzer()
        
        # Ensemble weights
        self.ensemble_weights = {
            'mcda': 0.5,
            'collaborative': 0.3,
            'nlp_similarity': 0.2
        }
    
    def get_recommendations(self, user_profile: Dict) -> List[Dict]:
        """
        Generate ensemble recommendations combining all algorithms
        """
        recommendations = []
        
        for medicine in self.medicine_database:
            # 1. MCDA Score
            mcda_score, _ = self.mcda_engine.calculate_recommendation_score(
                medicine, user_profile
            )
            
            # 2. Collaborative Filtering Score
            cf_score = self.collaborative_filter.predict_user_medicine_affinity(
                user_profile['user_id'], medicine['id']
            )
            
            # 3. NLP Similarity Score
            nlp_score = self._calculate_nlp_similarity(medicine, user_profile)
            
            # 4. Safety Check
            is_safe, safety_reason, safety_confidence = self.safety_tree.is_medicine_safe(
                user_profile, medicine
            )
            
            if is_safe:
                # Calculate ensemble score
                ensemble_score = (
                    self.ensemble_weights['mcda'] * mcda_score +
                    self.ensemble_weights['collaborative'] * (cf_score / 5) +
                    self.ensemble_weights['nlp_similarity'] * nlp_score
                )
                
                recommendations.append({
                    'medicine': medicine,
                    'ensemble_score': ensemble_score,
                    'mcda_score': mcda_score,
                    'cf_score': cf_score,
                    'nlp_score': nlp_score,
                    'safety_confidence': safety_confidence
                })
        
        # Sort by ensemble score
        recommendations.sort(key=lambda x: x['ensemble_score'], reverse=True)
        
        return recommendations[:10]  # Top 10 recommendations
```

This comprehensive machine learning implementation ensures that AyurRecommend Pro provides accurate, safe, and personalized recommendations while continuously learning and improving from user interactions and feedback.