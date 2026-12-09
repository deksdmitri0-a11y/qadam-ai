module.exports = async function (req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Метод не поддерживается"
    });
  }

  const message = req.body?.message?.trim();

  if (!message) {
    return res.status(400).json({
      error: "Напишите вопрос"
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: "API key не настроен"
    });
  }

  try {
    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization":
            `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          instructions:
            "Ты Қадам AI — образовательный помощник. " +
            "Отвечай на казахском или русском языке " +
            "в зависимости от языка ученика. " +
            "Объясняй понятно, помогай учиться.",
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: "Ошибка OpenAI API"
      });
    }

    return res.status(200).json({
      answer: data.output_text
    });

  } catch (error) {
    return res.status(500).json({
      error: "Ошибка сервера"
    });
  }
};
