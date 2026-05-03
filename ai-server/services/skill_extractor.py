import json
from .groq_client import generate_response

def extract_skills(text):
    prompt = f"""
    Extract technical and soft skills from the following text:
    "{text}"

    Return ONLY a JSON list of strings. Example: ["Python", "Communication", "Leadership"]
    """
    res = generate_response(prompt)
    try:
        start_idx = res.find('[')
        end_idx = res.rfind(']') + 1
        if start_idx != -1 and end_idx != -1:
            json_str = res[start_idx:end_idx]
            return json.loads(json_str)
        return json.loads(res)
    except Exception as e:
        print(f"Failed to parse JSON in skill_extractor: {e}")
        return []
