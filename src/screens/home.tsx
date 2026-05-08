import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Item = {
  id: string;
  description: string;
  value: number; // sempre número puro
};

// formata número para BRL
const formatCurrency = (value: string) => {
  const onlyNumbers = value.replace(/\D/g, "");
  const number = Number(onlyNumbers) / 100;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(number);
};

export const Home = () => {
  const [screen, setScreen] = useState<"list" | "form">("list");

  const [list, setList] = useState<Item[]>([]);

  const [description, setDescription] = useState("");
  const [value, setValue] = useState(""); // valor cru (sem formatação)

  const [error, setError] = useState("");

  // input de valor (guarda só números)
  const handleValueChange = (text: string) => {
    const onlyNumbers = text.replace(/\D/g, "");
    setValue(onlyNumbers);
  };

  const addItem = () => {
    const numericValue = Number(value) / 100;

    if (!description.trim()) {
      setError("Descrição não pode estar vazia");
      return;
    }

    if (!numericValue || numericValue <= 0) {
      setError("Valor deve ser maior que zero");
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      description,
      value: numericValue,
    };

    setList((prev) => [...prev, newItem]);

    setDescription("");
    setValue("");
    setError("");
    setScreen("list");
  };

  const removeItem = (id: string) => {
    setList((prev) => prev.filter((item) => item.id !== id));
  };

  const total = list.reduce((acc, item) => acc + item.value, 0);

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.item}>
      <View>
        <Text>{item.description}</Text>
        <Text>
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(item.value)}
        </Text>
      </View>

      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <Text style={{ color: "red" }}>Excluir</Text>
      </TouchableOpacity>
    </View>
  );

  // =========================
  // TELA 1 - LISTA
  // =========================
  if (screen === "list") {
    return (
      <View style={styles.container}>
        <Text style={styles.total}>
          Total:{" "}
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(total)}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen("form")}
        >
          <Text style={styles.textButton}>Adicionar gasto</Text>
        </TouchableOpacity>

        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      </View>
    );
  }

  // =========================
  // TELA 2 - FORMULÁRIO
  // =========================
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        placeholder="Valor"
        style={styles.input}
        value={formatCurrency(value)}
        onChangeText={handleValueChange}
        keyboardType="numeric"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={addItem}>
        <Text style={styles.textButton}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "gray", marginTop: 10 }]}
        onPress={() => setScreen("list")}
      >
        <Text style={styles.textButton}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 12,
    marginBottom: 12,
  },

  button: {
    height: 52,
    backgroundColor: "green",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  textButton: {
    color: "#fff",
    fontWeight: "bold",
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  error: {
    color: "red",
    marginBottom: 10,
  },    

  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
});