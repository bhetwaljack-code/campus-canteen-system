
// AI Customer Feedback Analysis

const trainingData = [
    { text: "The food is delicious", sentiment: "positive" },
    { text: "Excellent service and tasty food", sentiment: "positive" },
    { text: "I love the momo", sentiment: "positive" },
    { text: "Very fresh and amazing food", sentiment: "positive" },

    { text: "The food is terrible", sentiment: "negative" },
    { text: "Very slow and bad service", sentiment: "negative" },
    { text: "The food is cold", sentiment: "negative" },
    { text: "I hate this food", sentiment: "negative" }
];

function analyzeFeedback(feedback) {
    const words = feedback.toLowerCase().split(/\W+/);

    const positiveWords = [
        "delicious", "excellent", "tasty", "love",
        "fresh", "amazing", "good", "great"
    ];

    const negativeWords = [
        "terrible", "slow", "bad", "cold",
        "hate", "poor", "awful", "worst"
    ];

    let positiveScore = 0;
    let negativeScore = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) positiveScore++;
        if (negativeWords.includes(word)) negativeScore++;
    });

    let result;

    if (positiveScore > negativeScore) {
        result = "Positive";
    } else if (negativeScore > positiveScore) {
        result = "Negative";
    } else {
        result = "Neutral";
    }

    return result;
}

window.analyzeFeedback = analyzeFeedback;

