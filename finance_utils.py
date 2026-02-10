
import numpy as np

def calculate_emi(principal, rate_annual=8.5, tenure_years=20):
    """Calculate monthly EMI."""
    r = (rate_annual / 12) / 100
    n = tenure_years * 12
    emi = principal * r * ((1 + r)**n) / (((1 + r)**n) - 1)
    return round(emi, 2)

def buy_vs_rent_analysis(buy_price, monthly_rent, appreciation_rate=0.06, rent_inflation=0.05, years=10):
    """
    Perform a break-even analysis over a specified period.
    Returns the year where buying becomes more profitable than renting.
    """
    opportunity_cost_rate = 0.08  # 8% if money was in MF/Equity
    initial_downpayment = buy_price * 0.20
    registration_costs = buy_price * 0.07
    
    net_buy_cost = initial_downpayment + registration_costs
    net_rent_cost = 0
    
    current_rent = monthly_rent
    current_property_value = buy_price
    
    for year in range(1, 31):
        net_rent_cost += (current_rent * 12)
        current_rent *= (1 + rent_inflation)
        current_property_value *= (1 + appreciation_rate)
        
        # Simplified: If rent paid > (Buy costs - Equity Gain)
        equity_gain = current_property_value - buy_price
        if net_rent_cost > (net_buy_cost + (buy_price * 0.5) - equity_gain):
            return year
            
    return 30

def calculate_affordability_score(salary, emi, maintenance):
    """Check if EMI + Maintenance is within 40% of salary."""
    total_outgo = emi + maintenance
    ratio = total_outgo / salary
    is_risky = ratio > 0.40
    return round(ratio, 2), is_risky
