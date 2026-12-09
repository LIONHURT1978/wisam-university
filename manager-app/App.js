
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  StyleSheet
} from 'react-native';

export default function App() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const sendUpdate = () => {
    if (!title.trim() || !message.trim()) {
      Alert.alert('تنبيه', 'يرجى إدخال عنوان ومحتوى التحديث');
      return;
    }

    Alert.alert(
      'تم تجهيز التحديث',
      'سيتم ربط الإرسال الجماعي في الخطوة القادمة.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.logo}>W</Text>
          <Text style={styles.headerTitle}>
            WISAM UNIVERSITY
          </Text>
          <Text style={styles.headerSubtitle}>
            نظام إدارة الجامعات
          </Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.welcome}>
            لوحة تحكم المدير
          </Text>

          <Text style={styles.description}>
            إدارة وإرسال التحديثات لجميع منتسبي الجامعة
          </Text>

          <View style={styles.stats}>
            <Text style={styles.statNumber}>∞</Text>
            <Text style={styles.statLabel}>
              نظام متعدد الجامعات
            </Text>
          </View>

          <Text style={styles.sectionTitle}>
            إرسال تحديث جديد
          </Text>

          <Text style={styles.label}>عنوان التحديث</Text>

          <TextInput
            style={styles.input}
            placeholder="اكتب عنوان الإعلان"
            value={title}
            onChangeText={setTitle}
            textAlign="right"
          />

          <Text style={styles.label}>محتوى التحديث</Text>

          <TextInput
            style={styles.textArea}
            placeholder="اكتب تفاصيل الإعلان أو التعليمات..."
            value={message}
            onChangeText={setMessage}
            multiline
            textAlign="right"
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.sendButton}
            onPress={sendUpdate}
          >
            <Text style={styles.sendText}>
              إرسال لجميع المنتسبين
            </Text>
          </TouchableOpacity>

          <Text style={styles.note}>
            سيتم حفظ سجل التحديثات وإظهار حالة الاستلام.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F7'
  },
  header: {
    backgroundColor: '#A90F25',
    padding: 28,
    alignItems: 'center'
  },
  logo: {
    color: '#A90F25',
    backgroundColor: '#FFFFFF',
    width: 65,
    height: 65,
    borderRadius: 35,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 36,
    fontWeight: '900'
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 12
  },
  headerSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 5
  },
  content: {
    padding: 20
  },
  welcome: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'right',
    color: '#222'
  },
  description: {
    fontSize: 14,
    color: '#777',
    textAlign: 'right',
    marginTop: 8
  },
  stats: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginTop: 22,
    alignItems: 'center'
  },
  statNumber: {
    fontSize: 32,
    color: '#A90F25',
    fontWeight: '900'
  },
  statLabel: {
    color: '#555',
    fontSize: 14
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'right',
    marginTop: 30,
    marginBottom: 12
  },
  label: {
    textAlign: 'right',
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 8,
    color: '#333'
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5'
  },
  textArea: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    height: 150,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5'
  },
  sendButton: {
    backgroundColor: '#A90F25',
    padding: 17,
    borderRadius: 14,
    marginTop: 25
  },
  sendText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center'
  },
  note: {
    color: '#888',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 18
  }
});
