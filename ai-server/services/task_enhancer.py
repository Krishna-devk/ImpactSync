import json
from .groq_client import generate_response

def enhance_task(description):
    prompt = f"""
    Convert the following into a structured NGO task:
    "{description}"

    Return ONLY a valid JSON object with the following keys:
    - title (string)
    - description (string)
    - skills_required (list of strings)
    - estimated_time (string)
    """

    res = generate_response(prompt)
    try:
        # Attempt to parse json from response
        # Find the first { and last } to extract JSON in case of extra text
        start_idx = res.find('{')
        end_idx = res.rfind('}') + 1
        if start_idx != -1 and end_idx != -1:
            json_str = res[start_idx:end_idx]
            return json.loads(json_str)
        return json.loads(res)
    except Exception as e:
        print(f"Failed to parse JSON in task_enhancer: {e}")
        return {
            "title": "Enhanced Task",
            "description": res,
            "skills_required": [],
            "estimated_time": "Unknown"
        }
