# AyurRecommend Pro - Datasets Documentation

## 📊 Core Datasets

### **1. Medicine Database (medicines.ts)**

**Dataset Size**: 15 comprehensive Ayurvedic medicines
**Purpose**: Core repository of Ayurvedic medicines with detailed information

#### **Data Structure**:
```typescript
interface Medicine {
  id: string;                    // Unique identifier
  name: string;                  // English name
  sanskritName: string;          // Sanskrit/Devanagari name
  category: string;              // Health category
  type: MedicineType;           // Form of medicine
  mainIngredients: string[];     // Primary ingredients
  indications: string[];         // Medical indications
  symptoms: string[];            // Treatable symptoms
  bodySystem: string[];          // Affected body systems
  prakriti: Dosha[];            // Suitable constitution types
  dosage: string;               // Recommended dosage
  precautions: string[];        // Safety precautions
  benefits: string[];           // Health benefits
  severity: Severity;           // Condition severity
  description: string;          // Detailed description
}
```

#### **Sample Data Categories**:

**Digestive Health (5 medicines)**:
- Triphala Churna - Universal digestive tonic
- Hingwashtak Churna - Gas and bloating relief
- Avipattikar Churna - Acidity and heartburn
- Kutajghan Vati - Diarrhea and dysentery
- Punarnava Mandur - Anemia and circulation

**Respiratory Health (2 medicines)**:
- Tulsi Churna - Cough, cold, respiratory infections
- Sitopaladi Churna - Asthma, bronchitis, chest congestion

**Mental Health & Brain (3 medicines)**:
- Ashwagandha Churna - Stress, anxiety, immunity
- Brahmi Ghrita - Memory, concentration, mental fatigue
- Saraswatarishta - Cognitive enhancement, speech

**Specialized Categories (5 medicines)**:
- Arjuna Churna - Heart health, blood pressure
- Dashmularishta - Women's health, post-delivery care
- Chandraprabha Vati - Diabetes, urinary health
- Mahasudarshan Churna - Fever, infections, liver
- Yograj Guggul - Joint pain, arthritis

#### **Data Attributes Analysis**:

**Medicine Types Distribution**:
- Churna (Powder): 8 medicines (53%)
- Vati (Tablet): 4 medicines (27%)
- Ras (Liquid): 2 medicines (13%)
- Ghrita (Medicated Ghee): 1 medicine (7%)

**Severity Levels**:
- Mild: 4 medicines (27%)
- Moderate: 8 medicines (53%)
- Severe: 3 medicines (20%)

**Body Systems Coverage**:
- Digestive: 6 medicines
- Respiratory: 4 medicines
- Nervous: 4 medicines
- Immune: 3 medicines
- Cardiovascular: 2 medicines
- Reproductive: 2 medicines
- Musculoskeletal: 2 medicines

### **2. Symptoms Database**

**Dataset Size**: 30+ common symptoms
**Purpose**: Comprehensive symptom mapping for AI analysis

#### **Symptom Categories**:

**General Symptoms (7)**:
- cough, cold, fever, headache, body ache, fatigue, weakness

**Digestive Symptoms (6)**:
- indigestion, constipation, diarrhea, gas, bloating, acidity

**Musculoskeletal Symptoms (5)**:
- joint pain, back pain, muscle pain, stiffness, swelling

**Mental Health Symptoms (5)**:
- stress, anxiety, insomnia, depression, memory problems

**Cardiovascular Symptoms (4)**:
- high blood pressure, diabetes, heart problems, chest pain

**Dermatological Symptoms (5)**:
- skin problems, hair loss, dandruff, eczema, acne

**Urogenital Symptoms (3)**:
- urinary problems, kidney stones, frequent urination

**Women's Health Symptoms (3)**:
- menstrual problems, weakness after delivery, sexual weakness

### **3. Prakriti Assessment Dataset**

**Dataset Size**: 8 comprehensive questions
**Purpose**: Determine individual Ayurvedic constitution

#### **Question Categories**:

**Physical Characteristics (3 questions)**:
- Body build and frame
- Skin type and texture
- Hair characteristics

**Physiological Functions (3 questions)**:
- Appetite patterns
- Sleep patterns
- Energy levels

**Mental & Emotional (2 questions)**:
- Stress response patterns
- Learning and memory styles

#### **Dosha Scoring System**:
- Each answer scores 3 points for dominant dosha
- Total possible score per dosha: 24 points
- Percentage calculation for balanced assessment

### **4. Health Tracking Dataset Structure**

**Purpose**: Monitor user health metrics over time

#### **Tracked Metrics**:
```typescript
interface HealthMetric {
  id: string;
  date: string;
  weight: number;                    // kg
  bloodPressure: {
    systolic: number;                // mmHg
    diastolic: number;               // mmHg
  };
  heartRate: number;                 // bpm
  temperature: number;               // °F
  sleepHours: number;               // hours
  stressLevel: number;              // 1-10 scale
  energyLevel: number;              // 1-10 scale
  symptoms: string[];               // current symptoms
  notes: string;                    // additional notes
}
```

### **5. Doctor Database (TeleMedicine)**

**Dataset Size**: 4 certified practitioners
**Purpose**: Telemedicine consultation services

#### **Doctor Profiles**:
```typescript
interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;               // years
  rating: number;                   // 1-5 scale
  languages: string[];
  availability: string;
  consultationFee: number;          // INR
  verified: boolean;
}
```

#### **Specializations Covered**:
- Panchakarma & Detox
- Herbal Medicine & Chronic Diseases
- Women's Health & Fertility
- Mental Health & Stress Management

### **6. Lifestyle Recommendations Dataset**

**Dataset Size**: 6 comprehensive lifestyle guides
**Purpose**: Holistic health improvement recommendations

#### **Categories**:
- Daily Routine (Dinacharya)
- Diet recommendations by dosha
- Exercise and yoga practices
- Breathing techniques (Pranayama)
- Sleep hygiene
- Seasonal detoxification

## 🔍 Data Quality & Validation

### **Data Sources**:
- Classical Ayurvedic texts (Charaka Samhita, Sushruta Samhita)
- Modern Ayurvedic pharmacopoeia
- Clinical research papers
- Certified Ayurvedic practitioners' input

### **Validation Methods**:
- Cross-reference with multiple Ayurvedic sources
- Expert practitioner review
- Clinical efficacy verification
- Safety profile assessment

### **Data Accuracy Measures**:
- Regular updates based on latest research
- Peer review process
- User feedback integration
- Continuous improvement cycle

## 📈 Data Analytics & Insights

### **Usage Patterns**:
- Most searched symptoms
- Popular medicine categories
- User engagement metrics
- Consultation frequency

### **Recommendation Accuracy**:
- Match score algorithms
- User satisfaction ratings
- Clinical outcome tracking
- Continuous algorithm improvement

### **Privacy & Security**:
- No personal health data storage
- Local processing of sensitive information
- Anonymized usage analytics
- HIPAA-compliant data handling

## 🔄 Data Update Mechanisms

### **Regular Updates**:
- Monthly medicine database reviews
- Seasonal lifestyle recommendation updates
- New symptom pattern integration
- Doctor availability updates

### **Quality Assurance**:
- Expert review panels
- User feedback integration
- Clinical validation processes
- Continuous monitoring systems

## 📊 Data Visualization

### **Health Trends**:
- Time-series charts for health metrics
- Dosha balance radar charts
- Progress tracking visualizations
- Comparative analysis graphs

### **Recommendation Insights**:
- Match score distributions
- Confidence level indicators
- Success rate analytics
- User preference patterns