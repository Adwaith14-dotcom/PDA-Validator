from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json
from pda_engine import PDA

app = Flask(__name__)
CORS(app)

validation_log = []
routing_log = []

def save_history(entry, filename="history_log.json"):
    entry["timestamp"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    try:
        with open(filename, "a") as f:
            f.write(json.dumps(entry) + "\n")
    except Exception as e:
        print("Failed to save history:", e)

@app.route('/validate', methods=['POST'])
def validate():
    try:
        data = request.get_json()
        message = data.get('message', '').strip()
        protocol = data.get('protocol', 'http').lower()

        if protocol == 'http':
            return validate_http(message)
        elif protocol == 'smtp':
            return validate_smtp(message)
        elif protocol == 'ftp':
            return validate_ftp(message)
        else:
            return jsonify({"error": f"Unsupported protocol: {protocol}"}), 400

    except Exception as e:
        print("ERROR during validation:", str(e))
        return jsonify({"error": f"Validation failed: {str(e)}"}), 400

def validate_http(message):
    lines = message.split('\n')
    stack = []
    is_valid = False
    reason = ""
    pda = PDA()
    pda.transition('q1')

    valid_methods = {"GET", "POST", "PUT", "DELETE"}

    if len(lines) >= 2:
        start_line = lines[0].strip().split()
        headers = [line.strip() for line in lines[1:] if line.strip()]

        if len(start_line) == 3:
            method, path, version = start_line
            if method in valid_methods and version.startswith("HTTP/"):
                required_headers = {"Host"}
                if method in {"POST", "PUT"}:
                    required_headers.add("Content-Length")

                found_headers = set()
                malformed = False

                for header in headers:
                    if ':' not in header:
                        malformed = True
                        reason = f"Malformed header: '{header}'"
                        pda.reject()
                        break
                    key = header.split(':', 1)[0].strip()
                    found_headers.add(key)
                    stack.append(key)
                    pda.push(key)

                if not malformed:
                    missing = required_headers - found_headers
                    if missing:
                        reason = f"Missing required header(s): {', '.join(missing)}"
                        pda.reject()
                    else:
                        is_valid = True
                        pda.accept()
            else:
                reason = "Invalid method or HTTP version"
                pda.reject()
        else:
            reason = "Malformed start line"
            pda.reject()
    else:
        reason = "Incomplete HTTP message"
        pda.reject()

    entry = {
        "type": "validation",
        "protocol": "http",
        "message": message,
        "valid": is_valid,
        "stack": stack,
        "reason": reason,
        "pda_trace": pda.get_trace()
    }

    validation_log.append(entry)
    save_history(entry)
    return jsonify(entry)

def validate_smtp(message):
    return jsonify({
        "type": "validation",
        "protocol": "smtp",
        "message": message,
        "valid": False,
        "stack": [],
        "reason": "SMTP validation not implemented yet",
        "pda_trace": []
    })

def validate_ftp(message):
    return jsonify({
        "type": "validation",
        "protocol": "ftp",
        "message": message,
        "valid": False,
        "stack": [],
        "reason": "FTP validation not implemented yet",
        "pda_trace": []
    })

@app.route('/route', methods=['POST'])
def route_message():
    try:
        data = request.get_json()
        message = data.get('message', '').strip()
        lines = message.split('\n')
        stack = []
        is_valid = False
        reason = ""
        role = "guest"

        valid_methods = {"GET", "POST", "PUT", "DELETE"}

        if len(lines) >= 2:
            start_line = lines[0].strip().split()
            headers = [line.strip() for line in lines[1:] if line.strip()]

            if len(start_line) == 3:
                method, path, version = start_line
                if method in valid_methods and version.startswith("HTTP/"):
                    required_headers = {"Host"}
                    if method in {"POST", "PUT"}:
                        required_headers.add("Content-Length")

                    found_headers = set()
                    malformed = False

                    for header in headers:
                        if ':' not in header:
                            malformed = True
                            reason = f"Malformed header: '{header}'"
                            break
                        key, value = header.split(':', 1)
                        key = key.strip()
                        value = value.strip()
                        found_headers.add(key)
                        stack.append(key)

                        if key == "X-User-Role":
                            role = value.lower()

                    if not malformed:
                        missing = required_headers - found_headers
                        if missing:
                            reason = f"Missing required header(s): {', '.join(missing)}"
                        else:
                            is_valid = True
                else:
                    reason = "Invalid method or HTTP version"
            else:
                reason = "Malformed start line"
        else:
            reason = "Incomplete HTTP message"

        if not is_valid:
            route = "/service/quarantine"
        elif path.startswith("/admin") and role != "admin":
            route = "/service/quarantine"
            reason += " | Unauthorized access to admin path"
        elif "Content-Length" in stack:
            route = "/service/data-ingest"
        else:
            route = "/service/basic-log"

        entry = {
            "type": "routing",
            "message": message,
            "valid": is_valid,
            "stack": stack,
            "reason": reason,
            "routed_to": route,
            "role": role
        }

        routing_log.append(entry)
        save_history(entry)
        return jsonify(entry)

    except Exception as e:
        print("ERROR during routing:", str(e))
        return jsonify({"error": f"Routing failed: {str(e)}"}), 400

@app.route('/enforce-security', methods=['POST'])
def enforce_security():
    try:
        data = request.get_json()
        message = data.get('message', '').strip()
        protocol = data.get('protocol', 'http').lower()

        if protocol == 'http':
            return enforce_http_security(message)
        elif protocol == 'smtp':
            return enforce_smtp_security(message)
        elif protocol == 'ftp':
            return enforce_ftp_security(message)
        else:
            return jsonify({"error": f"Unsupported protocol: {protocol}"}), 400

    except Exception as e:
        print("ERROR during security enforcement:", str(e))
        return jsonify({"error": f"Security check failed: {str(e)}"}), 400

def enforce_http_security(message):
    lines = message.split('\n')
    headers = [line.strip() for line in lines[1:] if ':' in line]
    stack = []
    violations = []

    forbidden_headers = {"X-Debug", "X-Trace-ID", "X-Bypass-Security"}
    sensitive_paths = {"/admin", "/secure-data"}
    auth_required = False
    has_auth = False

    if lines:
        start_line = lines[0].strip().split()
        if len(start_line) == 3:
            method, path, version = start_line
            if path in sensitive_paths:
                auth_required = True

    for header in headers:
        key, value = header.split(':', 1)
        key = key.strip()
        value = value.strip()
        stack.append(key)

        if key in forbidden_headers:
            violations.append(f"Forbidden header: {key}")
        if key == "Authorization":
            if value == "Bearer invalid":
                violations.append("Invalid authorization token")
            else:
                has_auth = True

    if auth_required and not has_auth:
        violations.append("Missing Authorization for sensitive path")

    is_secure = len(violations) == 0

    entry = {
        "type": "security",
        "protocol": "http",
        "message": message,
        "secure": is_secure,
        "violations": violations,
        "stack": stack
    }

    save_history(entry)
    return jsonify(entry)

def enforce_smtp_security(message):
    return jsonify({
        "type": "security",
        "protocol": "smtp",
        "message": message,
        "secure": False,
        "violations": ["SMTP security enforcement not implemented yet"],
        "stack": []
    })

def enforce_ftp_security(message):
    return jsonify({
        "type": "security",
        "protocol": "ftp",
        "message": message,
        "secure": False,
        "violations": ["FTP security enforcement not implemented yet"],
        "stack": []
    })

@app.route('/status', methods=['GET'])
def status():
    return jsonify({
        "status": "online",
        "version": "1.0",
        "message": "PDA Validator backend is running smoothly."
    })

@app.route('/smart-route', methods=['POST'])
def smart_route():
    try:
        data = request.get_json()
        message = data.get('message', '').strip()
        protocol = data.get('protocol', 'http').lower()
        role = data.get('role', 'guest').lower()

        if protocol == 'http':
            validation = validate_http(message).get_json()
            security = enforce_http_security(message).get_json()
        elif protocol == 'smtp':
            validation = validate_smtp(message).get_json()
            security = enforce_smtp_security(message).get_json()
        elif protocol == 'ftp':
            validation = validate_ftp(message).get_json()
            security = enforce_ftp_security(message).get_json()
        else:
            return jsonify({"error": f"Unsupported protocol: {protocol}"}), 400

        stack = validation.get("stack", [])
        trace = validation.get("pda_trace", [])
        violations = security.get("violations", [])
        path = extract_path_from_message(message)

        if violations:
            route = "/service/security-review"
            reason = "Security violations detected"
        elif not validation.get("valid", False):
            route = "/service/quarantine"
            reason = "Validation failed"
        elif path.startswith("/admin") and role != "admin":
            route = "/service/quarantine"
            reason = "Unauthorized access to admin path"
        elif "Authorization" in stack and "Content-Length" in stack:
            route = "/service/secure-ingest"
            reason = "Secure message with auth and content"
        elif "X-Debug" in stack:
            route = "/service/audit-log"
            reason = "Debug header detected"
        else:
            route = "/service/basic-log"
            reason = "Standard message"

        entry = {
            "type": "smart-routing",
            "protocol": protocol,
            "message": message,
            "role": role,
            "valid": validation.get("valid", False),
            "secure": security.get("secure", False),
            "stack": stack,
            "violations": violations,
            "routed_to": route,
            "reason": reason,
            "pda_trace": trace
        }

        save_history(entry)
        return jsonify(entry)

    except Exception as e:
        print("ERROR during smart routing:", str(e))
        return jsonify({"error": f"Smart routing failed: {str(e)}"}), 400

def extract_path_from_message(message):
    lines = message.split('\n')
    if lines:
        start_line = lines[0].strip().split()
        if len(start_line) == 3:
            return start_line[1]
    return ""

@app.route('/history', methods=['GET'])
def get_validation_history():
    return jsonify(validation_log)

@app.route('/routing-history', methods=['GET'])
def get_routing_history():
    return jsonify(routing_log)

if __name__ == '__main__':
    print("✅ Starting PDA Validator backend...")
    app.run(debug=True)