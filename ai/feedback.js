
// ==========================================
// CAMPUS CANTEEN - AI FEEDBACK ANALYZER
// Naive Bayes + Sentiment Vocabulary
// ==========================================

// 1. TRAINING DATASET
const trainingData = [
    // POSITIVE
    { text: "food is delicious tasty amazing wonderful excellent", label: "Positive" },
    { text: "momo is fresh juicy and yummy", label: "Positive" },
    { text: "service is fast friendly and helpful", label: "Positive" },
    { text: "staff is polite kind and cooperative", label: "Positive" },
    { text: "price is affordable reasonable and cheap", label: "Positive" },
    { text: "coffee tastes great superb and fantastic", label: "Positive" },
    { text: "food quality is outstanding and perfect", label: "Positive" },
    { text: "I enjoyed the meal very much", label: "Positive" },
    { text: "portion is generous and satisfying", label: "Positive" },
    { text: "canteen is clean and hygienic", label: "Positive" },
    { text: "waiting time is short and quick", label: "Positive" },
    { text: "overall experience was excellent", label: "Positive" },
    { text: "the food is brilliant and delightful", label: "Positive" },
    { text: "the taste is wonderful", label: "Positive" },

    // NEGATIVE
    { text: "food is terrible awful horrible and disgusting", label: "Negative" },
    { text: "momo is cold tasteless and stale", label: "Negative" },
    { text: "service is slow poor and disappointing", label: "Negative" },
    { text: "staff is rude unfriendly and careless", label: "Negative" },
    { text: "price is expensive unreasonable and costly", label: "Negative" },
    { text: "coffee tastes bad bitter and awful", label: "Negative" },
    { text: "food quality is poor and horrible", label: "Negative" },
    { text: "portion is too small", label: "Negative" },
    { text: "waiter took forever to serve us", label: "Negative" },
    { text: "waiting time is too long", label: "Negative" },
    { text: "canteen is dirty and unhygienic", label: "Negative" },
    { text: "overall experience was disappointing", label: "Negative" },
    { text: "the food was worst and disgusting", label: "Negative" },
    { text: "the food was overcooked and burnt", label: "Negative" },

    // NEUTRAL
    { text: "canteen is inside the college", label: "Neutral" },
    { text: "I ordered two plates of momo", label: "Neutral" },
    { text: "menu has many food items", label: "Neutral" },
    { text: "canteen opens in the morning", label: "Neutral" },
    { text: "I bought a cup of coffee", label: "Neutral" },
    { text: "there are tables in the canteen", label: "Neutral" },
    { text: "the canteen has three workers", label: "Neutral" },
    { text: "I visited the canteen yesterday", label: "Neutral" },
    { text: "the menu contains different drinks", label: "Neutral" }
];

// 2. TOKENIZATION
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-z\s']/g, " ")
        .split(/\s+/)
        .filter(word => word.length > 0);
}

// 3. TRAIN NAIVE BAYES MODEL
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

        const current = model.classes[item.label];
        current.documents++;

        words.forEach(word => {
            model.vocabulary.add(word);

            current.wordCounts[word] =
                (current.wordCounts[word] || 0) + 1;

            current.totalWords++;
        });
    });

    return model;
}

const trainedModel = trainModel(trainingData);

// 4. NAIVE BAYES PREDICTION
function predictNaiveBayes(text) {
    const words = tokenize(text);
    const labels = Object.keys(trainedModel.classes);
    const vocabularySize = trainedModel.vocabulary.size;

    const scores = {};

    labels.forEach(label => {
        const current = trainedModel.classes[label];

        let score = Math.log(
            current.documents / trainingData.length
        );

        words.forEach(word => {
            const count = current.wordCounts[word] || 0;

            const probability = (count + 1) /
                (current.totalWords + vocabularySize);

            score += Math.log(probability);
        });

        scores[label] = score;
    });

    const sorted = labels.sort(
        (a, b) => scores[b] - scores[a]
    );

    return {
        label: sorted[0],
        confidenceGap: scores[sorted[0]] - scores[sorted[1]]
    };
}

// 5. POSITIVE VOCABULARY
const positiveWords = new Set(tokenize(`
good great excellent amazing awesome superb outstanding
fantastic wonderful brilliant perfect beautiful best
delicious tasty yummy fresh juicy flavorful flavoursome
lovely enjoyable enjoyable satisfying delightful pleasant
impressive incredible remarkable exceptional marvelous
fabulous magnificent fantastic appealing appetizing
affordable cheap reasonable budget friendly economical
fast quick efficient helpful polite kind friendly welcoming
cooperative professional generous clean hygienic sanitary
comfortable convenient fresh crispy crunchy soft smooth
perfectly cooked well-cooked deliciousness quality
recommend recommended love loved liked enjoy enjoyed
happy satisfied pleased grateful awesome fantastic
sweet tasty rich refreshing excellent superb
`));

// 6. NEGATIVE VOCABULARY
const negativeWords = new Set(tokenize(`
bad terrible awful horrible worst disgusting gross
tasteless stale rotten spoiled cold raw burnt overcooked
undercooked oily greasy bland bitter salty sour
expensive costly overpriced unreasonable unaffordable
slow late delayed rude unfriendly careless unhelpful
dirty unhygienic filthy messy uncomfortable inconvenient
poor disappointing dissatisfied unhappy frustrating
annoying unpleasant pathetic useless terrible
small tiny insufficient inadequate waste disappointing
weak tasteless flavorless smelly horrible
poorly cooked undercooked overcooked
forever waiting lengthy crowded noisy
stolen broken damaged careless
`));

// 7. NEGATION WORDS
const negationWords = new Set([
    "not", "no", "never", "neither", "nor",
    "isnt", "wasnt", "arent", "werent",
    "dont", "doesnt", "didnt", "cant",
    "couldnt", "wouldnt", "shouldnt",
    "hardly", "barely"
]);

// 8. FIND SENTIMENT IN A SENTENCE
function getSentimentScore(text) {
    const words = tokenize(text);

    let positive = 0;
    let negative = 0;
    let matched = 0;

    words.forEach((word, index) => {
        let isPositive = positiveWords.has(word);
        let isNegative = negativeWords.has(word);

        if (!isPositive && !isNegative) return;

        matched++;

        // Check whether a negation word appears
        // within the previous three words.
        const previousWords = words.slice(
            Math.max(0, index - 3),
            index
        );

        const isNegated = previousWords.some(
            previous => negationWords.has(previous)
        );

        if (isNegated) {
            const oldPositive = isPositive;
            isPositive = isNegative;
            isNegative = oldPositive;
        }

        if (isPositive) positive++;
        if (isNegative) negative++;
    });

    return { positive, negative, matched };
}

// 9. CLASSIFY ONE PART OF FEEDBACK
function classifyPart(text) {
    const opinion = getSentimentScore(text);

    if (opinion.positive > opinion.negative) {
        return "Positive";
    }

    if (opinion.negative > opinion.positive) {
        return "Negative";
    }

    if (opinion.positive > 0 && opinion.negative > 0) {
        return "Mixed";
    }

    // Use Naive Bayes if no known opinion words
    const prediction = predictNaiveBayes(text);

    if (
        opinion.matched === 0 &&
        prediction.confidenceGap >= 1.5
    ) {
        return prediction.label;
    }

    return "Neutral";
}

// 10. ANALYZE COMPLETE FEEDBACK
function analyzeFeedback(feedback) {
    if (!feedback || !feedback.trim()) {
        return "Neutral";
    }

    // Separate different opinions
    const parts = feedback.toLowerCase()
        .split(/\b(?:but|however|although|yet|whereas)\b|[.!?;,]|\band\b/)
        .map(part => part.trim())
        .filter(part => part.length > 0);

    let hasPositive = false;
    let hasNegative = false;

    parts.forEach(part => {
        const result = classifyPart(part);

        if (result === "Positive" || result === "Mixed") {
            hasPositive = true;
        }

        if (result === "Negative" || result === "Mixed") {
            hasNegative = true;
        }
    });

    if (hasPositive && hasNegative) {
        return "Mixed";
    }

    if (hasPositive) {
        return "Positive";
    }

    if (hasNegative) {
        return "Negative";
    }

    return "Neutral";
}

// 11. MAKE FUNCTION AVAILABLE TO WEBSITE
window.analyzeFeedback = analyzeFeedback;

console.log("Campus Canteen AI Feedback Analyzer loaded!");
