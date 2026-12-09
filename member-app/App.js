
import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  SafeAreaView, StyleSheet, ActivityIndicator
} from 'react-native';

import {
  initDatabase,
  getNews,
  saveNews
} from './database';

const RED = '#B20F2B';

export default function App() {
  const [page, setPage] = useState('الرئيسية');
  const [menu, setMenu] = useState(false);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    async function prepareDatabase() {
      try {
        await initDatabase();

        const savedNews = await getNews();
        setNews(savedNews);
        setDbReady(true);
      } catch (error) {
        console.log('Database error:', error);
      } finally {
        setLoading(false);
      }
    }

    prepareDatabase();
  }, []);

  const services = [
    'الملف الشخصي',
    'الرواتب',
    'المستمسكات الشخصية',
    'إدارة العائلة'
  ];

  const tabs = [
    ['تواصل', '☏'],
    ['الكليات', '▤'],
    ['الخدمات', '⚙'],
    ['صور', '▧'],
    ['الرئيسية', '⌂']
  ];

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => setMenu(!menu)}>
          <Text style={s.menuIcon}>☷</Text>
        </TouchableOpacity>

        <Text style={s.user}>وسام عبد الستار</Text>
        <Text style={s.logo}>W</Text>
      </View>

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={RED} />
          <Text>تهيئة قاعدة البيانات...</Text>
        </View>
      ) : menu ? (
        <ScrollView style={s.menu}>
          {services.map(item => (
            <TouchableOpacity
              key={item}
              style={s.menuItem}
              onPress={() => {
                setPage(item);
                setMenu(false);
              }}>
              <Text style={s.menuText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <ScrollView style={s.content}>
          <Text style={s.heading}>{page}</Text>

          {page === 'الرئيسية' ? (
            <>
              <Text style={s.section}>آخر الأخبار</Text>

              {news.length === 0 ? (
                <View style={s.card}>
                  <Text style={s.cardTitle}>
                    أخبار ونشاطات الجامعة
                  </Text>
                  <Text style={s.date}>
                    لا توجد أخبار جديدة حالياً
                  </Text>
                </View>
              ) : news.map(item => (
                <View key={item.id} style={s.card}>
                  <Text style={s.cardTitle}>
                    {item.title}
                  </Text>
                  <Text style={s.date}>
                    {item.content}
                  </Text>
                </View>
              ))}

              <Text style={s.section}>آخر الفيديوهات</Text>
              <View style={s.card}>
                <Text style={s.cardTitle}>
                  فيديوهات الجامعة ونشاطاتها
                </Text>
                <Text style={s.date}>
                  ستظهر الفيديوهات المنشورة هنا
                </Text>
              </View>
            </>
          ) : (
            <View style={s.card}>
              <Text style={s.cardTitle}>{page}</Text>
              <Text style={s.date}>
                سيتم تجهيز هذه الخدمة وربطها ببيانات المنتسب.
              </Text>
            </View>
          )}

          <Text style={s.status}>
            {dbReady
              ? 'قاعدة البيانات المحلية جاهزة'
              : 'تعذر تهيئة قاعدة البيانات'}
          </Text>
        </ScrollView>
      )}

      <View style={s.bottom}>
        {tabs.map(([name, icon]) => (
          <TouchableOpacity
            key={name}
            style={s.tab}
            onPress={() => {
              setPage(name);
              setMenu(false);
            }}>
            <Text style={[
              s.tabIcon,
              page === name && s.active
            ]}>{icon}</Text>

            <Text style={[
              s.tabText,
              page === name && s.active
            ]}>{name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 90,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderColor: '#eee'
  },
  logo: {
    backgroundColor: RED,
    color: '#fff',
    fontSize: 27,
    fontWeight: '900',
    borderRadius: 40,
    padding: 12
  },
  user: { fontSize: 20, fontWeight: '900', color: '#222' },
  menuIcon: { fontSize: 30, color: RED },
  content: { flex: 1, padding: 18 },
  heading: {
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'right',
    marginVertical: 20
  },
  section: {
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'right',
    marginTop: 25,
    marginBottom: 15
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 17,
    marginBottom: 18,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#eee'
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'right',
    marginTop: 15
  },
  date: {
    color: '#888',
    textAlign: 'right',
    marginTop: 10
  },
  menu: {
    flex: 1,
    padding: 18,
    backgroundColor: '#faf7fa'
  },
  menuItem: {
    backgroundColor: '#f0eeee',
    padding: 23,
    borderRadius: 18,
    marginVertical: 9
  },
  menuText: {
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'right'
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff'
  },
  tab: { alignItems: 'center', flex: 1 },
  tabIcon: { fontSize: 25, color: '#999' },
  tabText: { fontSize: 12, color: '#888', marginTop: 4 },
  active: { color: RED, fontWeight: '900' },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12
  },
  status: {
    textAlign: 'center',
    color: '#18834B',
    marginVertical: 20
  }
});
