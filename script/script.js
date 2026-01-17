document
  .getElementById("predictForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get input values
    const sepalLength = parseFloat(
      document.getElementById("sepal_length").value,
    );
    const sepalWidth = parseFloat(document.getElementById("sepal_width").value);
    const petalLength = parseFloat(
      document.getElementById("petal_length").value,
    );
    const petalWidth = parseFloat(document.getElementById("petal_width").value);

    // Selected model
    const modelType = document.getElementById("model_type").value;

    // Validation
    if (
      isNaN(sepalLength) ||
      isNaN(sepalWidth) ||
      isNaN(petalLength) ||
      isNaN(petalWidth)
    ) {
      alert("Please enter valid numbers for all features.");
      return;
    }

    // SAME format backend expects (dict)
    const payload = {
      sepal_length: sepalLength,
      sepal_width: sepalWidth,
      petal_length: petalLength,
      petal_width: petalWidth,
    };

    // SAME paths as backend
    const url =
      modelType === "logistic"
        ? "https://flowe-prediction-backend-1.onrender.com/predict/logistic"
        : "https://flowe-prediction-backend-1.onrender.com/predict/decision-tree";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      // Backend returns: model, prediction, probabilities
      const resultElement = document.getElementById("result");
      resultElement.innerText = `Predicted Species: ${data.prediction} (Model: ${data.model})`;
      resultElement.style.color = "blue";
    } catch (error) {
      console.error("Error:", error);
      const resultElement = document.getElementById("result");
      resultElement.innerText =
        "Error predicting. Make sure backend is running!";
      resultElement.style.color = "red";
    }
  });
