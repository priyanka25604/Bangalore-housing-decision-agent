
import streamlit as st
import requests

st.set_page_config(page_title="Bangalore Housing Agent", layout="wide")

st.title("🏙️ Bangalore Housing Decision Agent")
st.markdown("Agentic AI for Buy vs Rent Analysis")

with st.sidebar:
    st.header("Your Profile")
    salary = st.number_input("Monthly Salary (INR)", value=150000)
    budget = st.number_input("Property Budget (INR)", value=8500000)
    office = st.selectbox("Office Locality", ["Whitefield", "Manyata", "HSR", "Electronic City", "Sarjapur"])
    current_rent = st.number_input("Current Rent", value=35000)
    
    analyze_btn = st.button("Run Agentic Analysis", type="primary")

if analyze_btn:
    with st.spinner("🤖 Agents are debating your future..."):
        # Simulated API call to FastAPI
        payload = {"salary": salary, "budget": budget, "office": office, "current_rent": current_rent}
        # response = requests.post("http://localhost:8000/decide", json=payload)
        
        # Displaying mock result for UI demo
        st.success("Analysis Complete!")
        
        col1, col2 = st.columns(2)
        with col1:
            st.metric("Final Verdict", "BUY", delta="Confidence: 92%")
            st.info("**Reasoning:** The break-even period in Whitefield is currently 8.4 years. With your salary, the EMI is well within safety limits (28%).")
            
        with col2:
            st.subheader("Locality Risks")
            st.warning("⚠️ High Traffic (Score: 9/10)")
            st.error("🚨 Water Scarcity / Flood Risk (Medium)")
            
        st.subheader("Recommended Action Plan")
        st.write("1. Look for properties near ITPL to minimize commute.")
        st.write("2. Negotiate on secondary market units in older societies.")
