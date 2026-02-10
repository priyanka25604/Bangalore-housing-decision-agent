
from typing import TypedDict, List, Dict, Any
import json
from finance_utils import calculate_emi, buy_vs_rent_analysis
from data_manager import BangaloreDataManager
from google import genai

class AgentState(TypedDict):
    user_input: Dict[str, Any]
    planner_output: str
    data_results: List[Dict[str, Any]]
    finance_results: Dict[str, Any]
    final_decision: Dict[str, Any]
    retry_count: int
    confidence: float

class HousingDecisionAgent:
    def __init__(self, api_key):
        self.client = genai.Client(api_key=api_key)
        self.data_manager = BangaloreDataManager()

    def planner_node(self, state: AgentState):
        """Creates an execution plan based on user budget and office."""
        print("--- PLANNER NODE ---")
        return {"planner_output": "Proceeding with locality search near " + state['user_input']['office']}

    def data_node(self, state: AgentState):
        """Fetches locality and risk data."""
        print("--- DATA AGENT NODE ---")
        office = state['user_input']['office']
        stats = self.data_manager.get_locality_stats(office)
        similar = self.data_manager.find_similar_localities(state['user_input']['budget'] / 1000)
        return {"data_results": [stats] + similar}

    def finance_node(self, state: AgentState):
        """Performs hard calculations using tools."""
        print("--- FINANCE AGENT NODE ---")
        budget = state['user_input']['budget']
        emi = calculate_emi(budget * 0.8) # 80% loan
        stats = state['data_results'][0]
        breakeven = buy_vs_rent_analysis(budget, stats['rent_2bhk'])
        
        return {"finance_results": {
            "emi": emi,
            "breakeven_years": breakeven,
            "monthly_rent": stats['rent_2bhk']
        }}

    def critic_node(self, state: AgentState):
        """Evaluates decision and flags risks."""
        print("--- CRITIC NODE ---")
        verdict = "BUY" if state['finance_results']['breakeven_years'] < 12 else "RENT"
        confidence = 0.9 if state['retry_count'] == 0 else 0.95
        
        return {
            "final_decision": {
                "verdict": verdict,
                "confidence": confidence,
                "reasoning": f"Based on a breakeven of {state['finance_results']['breakeven_years']} years."
            }
        }

    def build_graph(self):
        # Simplified representation of the LangGraph structure
        # In actual langgraph: workflow = StateGraph(AgentState)
        pass

    def run(self, user_input):
        state = {
            "user_input": user_input,
            "retry_count": 0,
            "data_results": [],
            "finance_results": {},
            "planner_output": "",
            "final_decision": {},
            "confidence": 0.0
        }
        
        # Sequence execution (Nodes)
        state.update(self.planner_node(state))
        state.update(self.data_node(state))
        state.update(self.finance_node(state))
        state.update(self.critic_node(state))
        
        return state['final_decision']
