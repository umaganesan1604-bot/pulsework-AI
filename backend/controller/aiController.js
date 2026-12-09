
import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const askGemini = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                message: "Please enter the question"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });

        const answer = sanitizeOutput(response.text || " ");

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate AI response"
        });
    }
};

export const detectPotholeWithGemini = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a road image"
            });
        }

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: "Only JPG, PNG and WEBP images are allowed"
            });
        }

        const base64Image = req.file.buffer.toString("base64");

        const prompt = `
You are an AI road inspection assistant.

Analyze the uploaded road image carefully.

Determine whether a pothole is visible.

If a pothole is detected, analyze:
1. Whether a pothole is present.
2. Severity: Low, Medium or High.
3. Confidence score from 0 to 100.
4. Visible damage description.
5. Possible effects on vehicles and road users.
6. Possible road safety risks.
7. Recommended repair action.

Do not invent measurements or claim that an accident will definitely happen.
Only describe risks supported by the visible image.
If the image is not a road image or the pothole is not visible, clearly state that.

Return ONLY valid JSON in this format:

{
  "isPothole": true,
  "severity": "Medium",
  "confidence": 85,
  "description": "Description of visible pothole damage",
  "impacts": [
    "Possible impact on vehicles",
    "Possible safety risk"
  ],
  "repairSuggestion": "Recommended repair action"
}

If no pothole is detected, use:
{
  "isPothole": false,
  "severity": null,
  "confidence": 0,
  "description": "No pothole detected in the image",
  "impacts": [],
  "repairSuggestion": "No pothole repair recommendation"
}
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: [
                {
                    inlineData: {
                        mimeType: req.file.mimetype,
                        data: base64Image
                    }
                },
                {
                    text: prompt
                }
            ]
        });

        const rawText = response.text || "";

        const cleanedText = rawText
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const result = JSON.parse(cleanedText);

        if (
            typeof result.isPothole !== "boolean" ||
            !Array.isArray(result.impacts) ||
            !["Low", "Medium", "High"].includes(result.severity) &&
            result.isPothole
        ) {
            throw new Error("Invalid AI detection response");
        }

        return res.status(200).json({
            success: true,
            message: "AI image analysis completed",
            result
        });

    } catch (error) {
        console.error("Gemini Detection Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to analyze the image",
            error: error.message
        });
    }
};
