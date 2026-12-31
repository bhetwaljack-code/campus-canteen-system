function analyzeFeedback(feedback) {

    const positiveWords = [
        "delicious",
        "excellent",
        "tasty",
        "love",
        "fresh",
        "amazing",
        "good",
        "great",
        "wonderful",
        "friendly",
        "fast"
    ];

    const negativeWords = [
        "terrible",
        "slow",
        "bad",
        "cold",
        "hate",
        "poor",
        "awful",
        "worst",
        "expensive",
        "dirty",
        "unfriendly"
    ];

    const words = feedback.toLowerCase().split(/\W+/);

    let positive = 0;
    let negative = 0;

    words.forEach(function(word) {
        if (positiveWords.includes(word)) {
            positive++;
        }

        if (negativeWords.includes(word)) {
            negative++;
        }
    });

    if (positive > negative) {
        return "Positive 😊";
    }

    if (negative > positive) {
        return "Negative 😟";
    }

    return "Neutral 😐";
}

window.analyzeFeedback = analyzeFeedback;
