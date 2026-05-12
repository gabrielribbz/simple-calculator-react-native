import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { PaperProvider, Text, Button, MD3DarkTheme } from 'react-native-paper';

export default function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNumberInput = (num) => {
    if (waitingForNewValue) {
      setDisplayValue(num);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleOperatorInput = (op) => {
    if (operator && !waitingForNewValue) {
      const current = parseFloat(displayValue);
      const prev = parseFloat(previousValue);
      let result = 0;
      switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
      }
      setDisplayValue(String(result));
      setPreviousValue(String(result));
    } else {
      setPreviousValue(displayValue);
    }
    setOperator(op);
    setWaitingForNewValue(true);
  };

  const calculateResult = () => {
    if (!operator || !previousValue) return;

    const current = parseFloat(displayValue);
    const prev = parseFloat(previousValue);
    let result = 0;

    switch (operator) {
      case '+': result = prev + current; break;
      case '-': result = prev - current; break;
      case '*': result = prev * current; break;
      case '/': result = prev / current; break;
    }

    result = parseFloat(result.toPrecision(15));
    setDisplayValue(String(result));
    setOperator(null);
    setPreviousValue(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setDisplayValue('0');
    setOperator(null);
    setPreviousValue(null);
    setWaitingForNewValue(false);
  };

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <View style={styles.container}>
        <View style={styles.displayContainer}>
          <Text variant="displayLarge" style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {displayValue}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.row}>
            <Button mode="contained-tonal" onPress={handleClear} style={styles.button}>AC</Button>
            <Button mode="contained-tonal" style={styles.button} disabled>+/-</Button>
            <Button mode="contained-tonal" style={styles.button} disabled>%</Button>
            <Button mode="contained" onPress={() => handleOperatorInput('/')} style={styles.button}>/</Button>
          </View>
          <View style={styles.row}>
            <Button mode="outlined" onPress={() => handleNumberInput('7')} style={styles.button}>7</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('8')} style={styles.button}>8</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('9')} style={styles.button}>9</Button>
            <Button mode="contained" onPress={() => handleOperatorInput('*')} style={styles.button}>*</Button>
          </View>
          <View style={styles.row}>
            <Button mode="outlined" onPress={() => handleNumberInput('4')} style={styles.button}>4</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('5')} style={styles.button}>5</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('6')} style={styles.button}>6</Button>
            <Button mode="contained" onPress={() => handleOperatorInput('-')} style={styles.button}>-</Button>
          </View>
          <View style={styles.row}>
            <Button mode="outlined" onPress={() => handleNumberInput('1')} style={styles.button}>1</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('2')} style={styles.button}>2</Button>
            <Button mode="outlined" onPress={() => handleNumberInput('3')} style={styles.button}>3</Button>
            <Button mode="contained" onPress={() => handleOperatorInput('+')} style={styles.button}>+</Button>
          </View>
          <View style={styles.row}>
            <Button mode="outlined" onPress={() => handleNumberInput('0')} style={[styles.button, { flex: 2.1 }]}>0</Button>
            <Button mode="outlined" style={styles.button} onPress={() => handleNumberInput('.')}>.</Button>
            <Button mode="contained" onPress={calculateResult} style={styles.button} buttonColor="#ff8c00">=</Button>
          </View>
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'flex-end',
    padding: 16,
    paddingBottom: 40,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  displayText: {
    color: '#fff',
    fontWeight: '300',
    fontSize: 80,
  },
  buttonContainer: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 8,
  },
});
