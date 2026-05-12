import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Vibration } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');
const gap = 16;
const padding = 24;
const buttonSize = (width - padding * 2 - gap * 3) / 4;

const Calculator = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState<string | null>(null);
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const triggerHaptic = () => {
    Vibration.vibrate(15);
  };

  const handleNumberInput = (num: string) => {
    triggerHaptic();
    if (waitingForNewValue) {
      setDisplayValue(num);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleOperatorInput = (op: string) => {
    triggerHaptic();
    if (operator && !waitingForNewValue) {
      const current = parseFloat(displayValue);
      const prev = parseFloat(previousValue!);
      let result = 0;
      switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '×': result = prev * current; break;
        case '÷': result = prev / current; break;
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
    triggerHaptic();
    if (!operator || !previousValue) return;

    const current = parseFloat(displayValue);
    const prev = parseFloat(previousValue);
    let result = 0;

    switch (operator) {
      case '+': result = prev + current; break;
      case '-': result = prev - current; break;
      case '×': result = prev * current; break;
      case '÷': result = prev / current; break;
    }

    result = parseFloat(result.toPrecision(15));
    
    setDisplayValue(String(result));
    setOperator(null);
    setPreviousValue(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    triggerHaptic();
    setDisplayValue('0');
    setOperator(null);
    setPreviousValue(null);
    setWaitingForNewValue(false);
  };

  const handleToggleSign = () => {
    triggerHaptic();
    setDisplayValue(String(parseFloat(displayValue) * -1));
  };

  const handlePercentage = () => {
    triggerHaptic();
    setDisplayValue(String(parseFloat(displayValue) / 100));
  };

  const handleDecimal = () => {
    triggerHaptic();
    if (waitingForNewValue) {
      setDisplayValue('0.');
      setWaitingForNewValue(false);
      return;
    }

    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const formatValue = (value: string) => {
    if (value === 'NaN' || value === 'Infinity') return 'Erro';
    
    if (value.length > 10 && !value.includes('e')) {
       return parseFloat(value).toExponential(5);
    }

    const parts = value.split('.');
    let integerPart = parts[0];
    const decimalPart = parts[1];
    
    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    
    if (decimalPart !== undefined) {
      return `${integerPart}.${decimalPart}`;
    }
    return integerPart;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0F2027', '#203A43', '#2C5364']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View style={[styles.decorCircle, { top: -100, left: -50, backgroundColor: '#00c6ff' }]} />
      <View style={[styles.decorCircle, { top: '35%', right: -150, backgroundColor: '#f77062' }]} />
      <View style={[styles.decorCircle, { bottom: -50, left: '10%', backgroundColor: '#fe5196' }]} />

      <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFillObject} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.displayContainer}>
          <Text style={styles.previousOperator}>
            {previousValue ? `${formatValue(previousValue)} ${operator}` : ''}
          </Text>
          <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {formatValue(displayValue)}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.row}>
            <GlassButton title={displayValue !== '0' ? "C" : "AC"} onPress={handleClear} variant="danger" />
            <GlassButton title="+/-" onPress={handleToggleSign} variant="secondary" />
            <GlassButton title="%" onPress={handlePercentage} variant="secondary" />
            <GlassButton title="÷" onPress={() => handleOperatorInput('÷')} variant="primary" active={operator === '÷'} />
          </View>
          <View style={styles.row}>
            <GlassButton title="7" onPress={() => handleNumberInput('7')} />
            <GlassButton title="8" onPress={() => handleNumberInput('8')} />
            <GlassButton title="9" onPress={() => handleNumberInput('9')} />
            <GlassButton title="×" onPress={() => handleOperatorInput('×')} variant="primary" active={operator === '×'} />
          </View>
          <View style={styles.row}>
            <GlassButton title="4" onPress={() => handleNumberInput('4')} />
            <GlassButton title="5" onPress={() => handleNumberInput('5')} />
            <GlassButton title="6" onPress={() => handleNumberInput('6')} />
            <GlassButton title="-" onPress={() => handleOperatorInput('-')} variant="primary" active={operator === '-'} />
          </View>
          <View style={styles.row}>
            <GlassButton title="1" onPress={() => handleNumberInput('1')} />
            <GlassButton title="2" onPress={() => handleNumberInput('2')} />
            <GlassButton title="3" onPress={() => handleNumberInput('3')} />
            <GlassButton title="+" onPress={() => handleOperatorInput('+')} variant="primary" active={operator === '+'} />
          </View>
          <View style={styles.row}>
            <GlassButton title="0" onPress={() => handleNumberInput('0')} isZero />
            <GlassButton title="." onPress={handleDecimal} />
            <GlassButton title="=" onPress={calculateResult} variant="accent" />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'default' | 'primary' | 'secondary' | 'danger' | 'accent';
  isZero?: boolean;
  active?: boolean;
}

const GlassButton = ({ title, onPress, variant = 'default', isZero = false, active = false }: GlassButtonProps) => {
  const getBackgroundColor = () => {
    if (active) return 'rgba(255, 255, 255, 0.4)';
    switch (variant) {
      case 'primary': return 'rgba(78, 205, 196, 0.2)';
      case 'secondary': return 'rgba(255, 255, 255, 0.1)';
      case 'danger': return 'rgba(255, 107, 107, 0.2)';
      case 'accent': return 'rgba(255, 230, 109, 0.2)';
      default: return 'rgba(255, 255, 255, 0.05)';
    }
  };

  const getTextColor = () => {
    if (active) return '#1F1C2C';
    switch (variant) {
      case 'primary': return '#4ECDC4';
      case 'danger': return '#FF6B6B';
      case 'accent': return '#FFE66D';
      default: return '#FFFFFF';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.buttonWrapper,
        isZero && { width: buttonSize * 2 + gap }
      ]}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <BlurView
        intensity={20}
        tint="light"
        style={[
          styles.buttonBlur,
          { backgroundColor: getBackgroundColor() }
        ]}
      >
        <Text style={[
          styles.buttonText, 
          { color: getTextColor() }, 
          isZero && { textAlign: 'left', width: '100%', paddingLeft: buttonSize / 2 - 8 }
        ]}>
          {title}
        </Text>
      </BlurView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  decorCircle: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    opacity: 0.6,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: padding,
    paddingBottom: 20,
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingBottom: 30,
  },
  previousOperator: {
    fontSize: 26,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 8,
    fontWeight: '300',
  },
  displayText: {
    fontSize: 84,
    color: '#fff',
    fontWeight: '200',
    letterSpacing: -2,
  },
  buttonContainer: {
    gap: gap,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: gap,
  },
  buttonWrapper: {
    width: buttonSize,
    height: buttonSize,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  buttonText: {
    fontSize: 34,
    fontWeight: '300',
  },
});

export default Calculator;
