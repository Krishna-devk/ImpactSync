from .groq_client import generate_response

def rerank(task, candidates):
    prompt = f"""
    Task: {task}
    Candidates: {candidates}

    Choose the best candidate and explain why.
    """
    return generate_response(prompt)
