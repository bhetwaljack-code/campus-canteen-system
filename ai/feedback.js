// 1. Training dataset
const trainingData = [{ text: "delicious tasty amazing wonderful excellent fresh superb outstanding fantastic awesome perfect brilliant satisfying delightful yummy food", label: "Positive" },
    { text: "momo is fresh and excellent", label: "Positive" },
    { text: "service is fast and friendly", label: "Positive" },
    { text: "staff is helpful and polite", label: "Positive" },
    { text: "price is reasonable and affordable", label: "Positive" },
    { text: "coffee tastes great", label: "Positive" },
    { text: "quality is excellent", label: "Positive" },
    { text: "I enjoyed the meal", label: "Positive" },
    { text: "portion is generous", label: "Positive" },

    { text: "terrible awful horrible bad food", label: "Negative" },
    { text: "momo is cold and tasteless", label: "Negative" },
    { text: "service is slow and poor", label: "Negative" },
    { text: "staff is rude and unfriendly", label: "Negative" },
    { text: "price is expensive and unreasonable", label: "Negative" },
    { text: "coffee tastes bad", label: "Negative" },
    { text: "food quality is poor", label: "Negative" },
    { text: "portion is too small", label: "Negative" },
    { text: "waiter took forever to serve us", label: "Negative" },
    { text: "waiting time is too long", label: "Negative" },
    { text: "canteen is dirty", label: "Negative" },

    { text: "canteen is inside the college", label: "Neutral" },
    { text: "I ordered two plates of momo", label: "Neutral" },
    { text: "menu has many food items", label: "Neutral" },
    { text: "canteen opens in the morning", label: "Neutral" },
    { text: "I bought a cup of coffee", label: "Neutral" },
    { text: "there are tables in the canteen", label: "Neutral" }
];

// 2. Tokenize text
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 0);
}

// 3. Train Naive Bayes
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

// 4. Naive Bayes prediction
function predictSentiment(text) {
    const words = tokenize(text);

    if (words.length === 0) return "Neutral";

    const labels = Object.keys(trainedModel.classes);
    const vocabularySize = trainedModel.vocabulary.size;

    let bestLabel = "";
    let highestScore = -Infinity;

    labels.forEach(label => {
        const currentClass = trainedModel.classes[label];

        let score = Math.log(
            currentClass.documents / trainingData.length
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

// 5. Detect clear positive and negative expressions
const positiveWords = [
    "delicious", "tasty", "amazing", "excellent",
    "wonderful", "fresh", "great", "friendly",
    "helpful", "affordable", "enjoyed""superb", "outstanding", "fantastic", "awesome",
"perfect", "brilliant", "satisfying", "delightful",
"yummy", "love", "excellent"
];

const negativeWords = [
    "terrible", "awful", "horrible", "bad",
    "slow", "poor", "rude", "unfriendly",
    "expensive", "dirty", "cold", "tasteless",
    "forever", "disappointing"
];

function getOpinion(text) {
    const words = tokenize(text);

    let positive = 0;
    let negative = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) positive++;
        if (negativeWords.includes(word)) negative++;
    });

    return { positive, negative };
}

// 6. Analyze complete feedback
function analyzeFeedback(feedback) {
    const parts = feedback.toLowerCase()
        .split(/\b(?:but|however|although|yet)\b|[.!?;]/)
        .map(part => part.trim())
        .filter(part => part.length > 0);

    let hasPositive = false;
    let hasNegative = false;

    parts.forEach(part => {
        const opinion = getOpinion(part);
        const prediction = predictSentiment(part);

        if (opinion.positive > opinion.negative) {
            hasPositive = true;
        } else if (opinion.negative > opinion.positive) {
            hasNegative = true;
        } else {
            if (prediction === "Positive") hasPositive = true;
            if (prediction === "Negative") hasNegative = true;
        }
    });

    if (hasPositive && hasNegative) return "Mixed";
    if (hasPositive) return "Positive";
    if (hasNegative) return "Negative";

    return "Neutral";
}

window.analyzeFeedback = analyzeFeedback;
