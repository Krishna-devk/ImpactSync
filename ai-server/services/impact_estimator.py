import json
from .groq_client import generate_response

def estimate_impact(desc):
    prompt = f"""
    Estimate the social impact of the following task:
    "{desc}"

    Return ONLY a valid JSON object with:
    - people_impacted (integer)
    - category (string: e.g., "Education", "Environment", "Health", "Social")
    """
    res = generate_response(prompt)
    try:
        start_idx = res.find('{')
        end_idx = res.rfind('}') + 1
        if start_idx != -1 and end_idx != -1:
            json_str = res[start_idx:end_idx]
            return json.loads(json_str)
        return json.loads(res)
    except Exception as e:
        print(f"Failed to parse JSON in impact_estimator: {e}")
        return {"people_impacted": 50, "category": "General"}
