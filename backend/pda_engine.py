class PDA:
    def __init__(self):
        self.stack = []
        self.state = 'q0'
        self.transitions = []
        self.accepted = False

    def push(self, symbol):
        self.stack.append(symbol)
        self.transitions.append((self.state, f'push({symbol})', list(self.stack)))

    def pop(self):
        if self.stack:
            popped = self.stack.pop()
            self.transitions.append((self.state, f'pop({popped})', list(self.stack)))
            return popped
        else:
            self.transitions.append((self.state, 'pop(EMPTY)', list(self.stack)))
            return None

    def transition(self, new_state):
        self.transitions.append((self.state, f'transition → {new_state}', list(self.stack)))
        self.state = new_state

    def accept(self):
        self.accepted = True
        self.transitions.append((self.state, 'ACCEPT', list(self.stack)))

    def reject(self):
        self.accepted = False
        self.transitions.append((self.state, 'REJECT', list(self.stack)))

    def get_trace(self):
        return self.transitions