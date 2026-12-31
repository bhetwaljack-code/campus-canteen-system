// Training dataset
const trainingData = [
    // Positive feedback
    { text: "food is delicious tasty amazing wonderful", label: "Positive" },
    { text: "momo is fresh and excellent", label: "Positive" },
    { text: "service is fast and friendly", label: "Positive" },
    { text: "staff is helpful and polite", label: "Positive" },
    { text: "price is reasonable and affordable", label: "Positive" },
    { text: "coffee tastes great", label: "Positive" },
    { text: "the quality is excellent", label: "Positive" },
    { text: "I enjoyed the meal", label: "Positive" },
    { text: "the portion is generous", label: "Positive" },
    { text: "the seating is comfortable", label: "Positive" },

    // Negative feedback
{ text: "the waiter was very slow", label: "Negative" },
{ text: "we waited too long for our order", label: "Negative" },
{ text: "the staff took forever to serve us", label: "Negative" },
{ text: "the service was disappointing", label: "Negative" },
{ text: "the food arrived late", label: "Negative" },
{ text: "the order took too much time", label: "Negative" },
{ text: "the waiter ignored our table", label: "Negative" },
{ text: "the staff was careless", label: "Negative" },
{ text: "the food was served cold", label: "Negative" },
{ text: "the waiting time was frustrating", label: "Negative" },
    { text: "food is terrible and awful", label: "Negative" },
    { text: "momo is cold and tasteless", label: "Negative" },
    { text: "service is slow and poor", label: "Negative" },
    { text: "staff is rude and unfriendly", label: "Negative" },
    { text: "price is expensive and unreasonable", label: "Negative" },
    { text: "coffee tastes bad", label: "Negative" },
    { text: "food quality is poor", label: "Negative" },
    { text: "I hated the meal", label: "Negative" },
    { text: "the portion is too small", label: "Negative" },
    { text: "the seating is uncomfortable", label: "Negative" },
    { text: "the waiter took forever to serve us", label: "Negative" },
    { text: "waiting time is too long", label: "Negative" },
    { text: "there is a hair in my food", label: "Negative" },
    { text: "the canteen is dirty", label: "Negative" },

    // Neutral feedback
    { text: "the canteen is inside the college", label: "Neutral" },
    { text: "I ordered two plates of momo", label: "Neutral" },
    { text: "the menu has many food items", label: "Neutral" },
    { text: "the canteen opens in the morning", label: "Neutral" },
    { text: "I bought a cup of coffee", label: "Neutral" },
    { text: "there are tables in the canteen", label: "Neutral" },
    { text: "I visited the canteen today", label: "Neutral" },
    { text: "the food costs one hundred rupees", label: "Neutral" }
];

// Convert text into words
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 0);
}

// Train Naive Bayes model
function trainModel(data) {
    const model = {
        classes: {},
        vocabulary: new Set()
    };

    data.forEach(item => {
        const words = tokenize(item.text);

        if (!model.classes[item.label]) {
            model.classes[item.label] = {
                documents: 0,
                wordCounts: {},
                totalWords: 0
            };
        }

        const currentClass = model.classes[item.label];
        currentClass.documents++;

        words.forEach(word => {
            model.vocabulary.add(word);
            currentClass.wordCounts[word] =
                (currentClass.wordCounts[word] || 0) + 1;
            currentClass.totalWords++;
        });
    });

    return model;
}

const trainedModel = trainModel(trainingData);

// Predict sentiment using Naive Bayes
function predictSentiment(text) {
    const words = tokenize(text);

    if (words.length === 0) {
        return "Neutral";
    }

    const labels = Object.keys(trainedModel.classes);
    const totalDocuments = trainingData.length;
    const vocabularySize = trainedModel.vocabulary.size;

    let bestLabel = "";
    let highestScore = -Infinity;

    labels.forEach(label => {
        const currentClass = trainedModel.classes[label];

        let score = Math.log(
            currentClass.documents / totalDocuments
        );

        words.forEach(word => {
            const count = currentClass.wordCounts[word] || 0;

            const probability = (count + 1) /
                (currentClass.totalWords + vocabularySize);

            score += Math.log(probability);
        });

        if (score > highestScore) {
            highestScore = score;
            bestLabel = label;
        }
    });

    return bestLabel;
}

// Analyze complete customer feedback
function analyzeFeedback(feedback) {
    const parts = feedback
        .toLowerCase()
        .split(/\b(?:but|however|although|yet)\b|[.!?;]/)
        .map(part => part.trim())
        .filter(part => part.length > 0);

    const results = parts.map(predictSentiment);

    const hasPositive = results.includes("Positive");
    const hasNegative = results.includes("Negative");

    if (hasPositive && hasNegative) {
        return "Mixed";
    }

    if (hasPositive) return "Positive";
    if (hasNegative) return "Negative";

    return "Neutral";
}

window.analyzeFeedback = analyzeFeedback;
