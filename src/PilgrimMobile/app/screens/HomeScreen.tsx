import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';

type Item = {
  id: string;
  title: string;
  address: string;
  phone: string;
  more?: string;
};

type Props = { apiUrl: string };

export default function HomeScreen({ apiUrl }: Props) {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        // seu JSON já é um array
        const items: Item[] = Array.isArray(json) ? json : [];
        if (alive) setData(items);
      } catch (e: any) {
        if (alive) setError(e?.message ?? 'Erro ao carregar');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [apiUrl]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error)   return <View style={styles.center}><Text>Erro: {error}</Text></View>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.line}>{item.address}</Text>
            <Text style={styles.line}>{item.phone}</Text>
            {!!item.more && <Text style={styles.more}>{item.more}</Text>}
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, elevation: 2 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  line: { fontSize: 14, color: '#333' },
  more: { fontSize: 13, color: '#666', marginTop: 6, fontStyle: 'italic' }
});
