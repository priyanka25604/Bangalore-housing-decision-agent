
import pandas as pd

# Mock dataset representing Task 1 & 2 (Cleaned Bangalore Data)
LOCALITY_DATA = [
    {"name": "Whitefield", "price_sqft": 8500, "rent_2bhk": 45000, "traffic": 9, "flood": 3, "growth": 0.12},
    {"name": "Sarjapur", "price_sqft": 7500, "rent_2bhk": 38000, "traffic": 8, "flood": 6, "growth": 0.15},
    {"name": "HSR Layout", "price_sqft": 11000, "rent_2bhk": 55000, "traffic": 7, "flood": 2, "growth": 0.08},
    {"name": "Electronic City", "price_sqft": 5500, "rent_2bhk": 28000, "traffic": 8, "flood": 2, "growth": 0.10},
    {"name": "Bellandur", "price_sqft": 9500, "rent_2bhk": 52000, "traffic": 10, "flood": 8, "growth": 0.11},
]

class BangaloreDataManager:
    def __init__(self):
        self.df = pd.DataFrame(LOCALITY_DATA)
    
    def get_locality_stats(self, name):
        res = self.df[self.df['name'].str.contains(name, case=False)]
        if not res.empty:
            return res.iloc[0].to_dict()
        return None

    def find_similar_localities(self, budget_sqft, max_traffic=8):
        # Simulated FAISS/Similarity Search
        matches = self.df[
            (self.df['price_sqft'] <= budget_sqft * 1.2) & 
            (self.df['traffic'] <= max_traffic)
        ]
        return matches.to_dict('records')
