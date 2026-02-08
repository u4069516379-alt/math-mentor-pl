from flask import Flask, request, jsonify
from flask_cors import CORS
import sympy as sp

app = Flask(__name__)
CORS(app)

@app.route('/solve', methods=['POST'])
def solve():
    data = request.json
    equation_str = data.get('equation', '')
    
    if not equation_str:
        return jsonify({'error': 'No equation provided'}), 400
    
    try:
        # Simple parsing for x^2 - 5x + 6 = 0 style equations
        if '=' in equation_str:
            lhs_str, rhs_str = equation_str.split('=')
            lhs = sp.parse_expr(lhs_str.replace('^', '**'))
            rhs = sp.parse_expr(rhs_str.replace('^', '**'))
            equation = sp.Eq(lhs, rhs)
        else:
            # Assume it's an expression set to 0
            expr = sp.parse_expr(equation_str.replace('^', '**'))
            equation = sp.Eq(expr, 0)
            
        solutions = sp.solve(equation)
        
        # Format solutions as strings
        result = [str(sol) for sol in solutions]
        
        return jsonify({
            'status': 'success',
            'equation': str(equation),
            'solutions': result
        })
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)
