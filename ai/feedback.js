// Training data for the Naive Bayes model
const trainingData = [
    { text: "The food is delicious and tasty", label: "Positive" },
    { text: "I love the fresh momo", label: "Positive" },
    { text: "Excellent food and great service", label: "Positive" },
    { text: "The coffee is amazing", label: "Positive" },
    { text: "The staff is friendly and helpful", label: "Positive" },
    { text: "The food is wonderful", label: "Positive" },
    { text: "Very good quality and nice taste", label: "Positive" },
    { text: "I enjoyed my lunch", label: "Positive" },

    { text: "The food is terrible", label: "Negative" },
    { text: "The service is very slow", label: "Negative" },
    { text: "The momo was cold and bad", label: "Negative" },
    { text: "I hate the food quality", label: "Negative" },
    { text: "The staff was unfriendly", label: "Negative" },
    { text: "Very poor service", label: "Negative" },
    { text: "The food was awful", label: "Negative" },
    { text: "Too expensive and disappointing", label: "Negative" },

    { text: "The canteen is inside the college", label: "Neutral" },
    { text: "I ordered two plates of momo", label: "Neutral" },
    { text: "The menu has many food items", label: "Neutral" },
    { text: "The canteen opens in the morning", label: "Neutral" },
    { text: "I bought a cup of coffee", label: "Neutral" },
    { text: "The food costs one hundred rupees", label: "Neutral" },
    { text: "There are tables in the canteen", label: "Neutral" },
    { text: "I visited the canteen today", label: "Neutral" }
];

// Convert sentences into words
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-z\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 0);
}

// Train the Naive Bayes model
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

// Train the model using labelled examples
const trainedModel = trainModel(trainingData);

// Predict the sentiment of new feedback
function analyzeFeedback(feedback) {
    const words = tokenize(feedback);

    if (words.length === 0) {
        return "Please enter valid feedback.";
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

            const probability =
                (count + 1) /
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

// Make the function available to the website
window.analyzeFeedback = analyzeFeedback;
