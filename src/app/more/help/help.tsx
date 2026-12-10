import {
    View,
    Text,
    StyleSheet,
    Pressable,
    ScrollView,
  } from 'react-native';
  
  import Ionicons from '@expo/vector-icons/Ionicons';
  import SearchBar from '@/components/search-bar';
  import PageHeader from '@/components/page-header';

  import { router } from 'expo-router';
  
  import { useState } from 'react';
  
  export default function HelpScreen() {
    const [search, setSearch] = useState('');
    const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  
    const toggleQuestion = (index: number) => {
      setOpenQuestion(
        openQuestion === index ? null : index
      );
    };
  
    const questions = [
      {
        question: 'Como cadastrar uma nova mídia?',
        answer:
          'Acesse a seção Mídias pelo menu inferior. Depois, utilize a opção de adicionar uma nova mídia e informe os dados necessários para realizar o cadastro.',
      },
      {
        question: 'Como criar uma playlist?',
        answer:
          'Acesse a seção Playlist e selecione a opção para criar uma nova playlist. Depois, adicione as mídias que deseja reproduzir e organize a ordem de exibição.',
      },
      {
        question: 'Como cadastrar uma nova tela?',
        answer:
          'Acesse a seção Telas e selecione a opção para adicionar uma nova tela. Informe os dados do dispositivo e conclua o cadastro.',
      },
      {
        question: 'Como alterar uma playlist?',
        answer:
          'Abra a playlist desejada na seção Playlist. Você poderá adicionar, remover ou reorganizar as mídias utilizadas na reprodução.',
      },
      {
        question: 'A mídia não está sendo exibida. O que fazer?',
        answer:
          'Verifique se a mídia está cadastrada corretamente, se está vinculada a uma playlist e se a tela está conectada e disponível no sistema.',
      },
      {
        question: 'Como entrar em contato com o suporte?',
        answer:
          'Caso o problema não seja solucionado pelas opções disponíveis nesta página, entre em contato com a equipe responsável pelo sistema.',
      },
    ];
  
    const filteredQuestions = questions.filter((item) =>
      item.question
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  
    return (
      <View style={styles.container}>
  
        <PageHeader title="Ajuda" onBack={() => router.back()} />
  
        {/* CONTEÚDO */}
  
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
  
          {/* INTRODUÇÃO */}
  
          <View style={styles.intro}>
  
            <View style={styles.iconContainer}>
              <Ionicons
                name="help-circle-outline"
                size={50}
                color="#3155D9"
              />
            </View>
  
            <Text style={styles.introTitle}>
              Como podemos ajudar?
            </Text>
  
            <Text style={styles.introDescription}>
              Encontre respostas para as principais dúvidas
              sobre o uso do Mídia Digital.
            </Text>
  
          </View>
  
          {/* BUSCA */}
  
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Pesquisar uma dúvida..."
            accessibilityLabel="Pesquisar dúvidas"
            onClear={() => setSearch('')}
          />
  
          {/* CATEGORIAS */}
  
          <Text style={styles.sectionTitle}>
            Categorias
          </Text>
  
          <View style={styles.categories}>
  
            <Category
              icon="images-outline"
              title="Mídias"
            />
  
            <Category
              icon="list-outline"
              title="Playlists"
            />
  
            <Category
              icon="desktop-outline"
              title="Telas"
            />
  
            <Category
              icon="settings-outline"
              title="Configurações"
            />
  
          </View>
  
          {/* PERGUNTAS FREQUENTES */}
  
          <Text style={styles.sectionTitle}>
            Perguntas frequentes
          </Text>
  
          <View style={styles.questionsContainer}>
  
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((item, index) => (
                <Pressable
                  key={index}
                  style={styles.question}
                  onPress={() => toggleQuestion(index)}
                >
  
                  <View style={styles.questionHeader}>
  
                    <Text style={styles.questionText}>
                      {item.question}
                    </Text>
  
                    <Ionicons
                      name={
                        openQuestion === index
                          ? 'chevron-up'
                          : 'chevron-down'
                      }
                      size={20}
                      color="#555"
                    />
  
                  </View>
  
                  {openQuestion === index && (
                    <Text style={styles.answer}>
                      {item.answer}
                    </Text>
                  )}
  
                </Pressable>
              ))
            ) : (
              <View style={styles.noResults}>
  
                <Ionicons
                  name="search-outline"
                  size={35}
                  color="#999"
                />
  
                <Text style={styles.noResultsTitle}>
                  Nenhum resultado encontrado
                </Text>
  
                <Text style={styles.noResultsText}>
                  Tente pesquisar utilizando outros termos.
                </Text>
  
              </View>
            )}
  
          </View>
  
          {/* SUPORTE */}
  
          <View style={styles.support}>
  
            <View style={styles.supportIcon}>
  
              <Ionicons
                name="headset-outline"
                size={28}
                color="#3155D9"
              />
  
            </View>
  
            <View style={styles.supportInfo}>
  
              <Text style={styles.supportTitle}>
                Ainda precisa de ajuda?
              </Text>
  
              <Text style={styles.supportDescription}>
                Entre em contato com nossa equipe de suporte.
              </Text>
  
            </View>
  
          </View>
  
          <Pressable
            style={styles.supportButton}
            onPress={() => {}}
          >
  
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={21}
              color="#fff"
            />
  
            <Text style={styles.supportButtonText}>
              Entrar em contato
            </Text>
  
          </Pressable>
  
          {/* INFORMAÇÃO */}
  
          <View style={styles.info}>
  
            <Ionicons
              name="information-circle-outline"
              size={20}
              color="#777"
            />
  
            <Text style={styles.infoText}>
              Antes de entrar em contato com o suporte,
              consulte as perguntas frequentes acima.
            </Text>
  
          </View>
  
        </ScrollView>
  
      </View>
    );
  }
  
  
  /* CATEGORIA */
  
  function Category({
    icon,
    title,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
  }) {
    return (
      <Pressable style={styles.category}>
  
        <View style={styles.categoryIcon}>
  
          <Ionicons
            name={icon}
            size={25}
            color="#3155D9"
          />
  
        </View>
  
        <Text style={styles.categoryTitle}>
          {title}
        </Text>
  
      </Pressable>
    );
  }
  
  
  const styles = StyleSheet.create({
  
    container: {
      flex: 1,
      paddingHorizontal: 20,
      backgroundColor: '#fff',
    },
  
    /* CONTEÚDO */
  
    content: {
      paddingBottom: 50,
    },
  
    /* INTRODUÇÃO */
  
    intro: {
      alignItems: 'center',
      marginBottom: 25,
    },
  
    iconContainer: {
      width: 90,
      height: 90,
      borderRadius: 20,
      backgroundColor: '#E8EDFF',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 15,
    },
  
    introTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: '#111',
      marginBottom: 8,
    },
  
    introDescription: {
      fontSize: 15,
      lineHeight: 22,
      color: '#777',
      textAlign: 'center',
      maxWidth: 330,
    },
  
    /* TÍTULOS */
  
    sectionTitle: {
      fontSize: 19,
      fontWeight: '700',
      color: '#111',
      marginBottom: 14,
    },
  
    /* CATEGORIAS */
  
    categories: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 30,
    },
  
    category: {
      width: '48%',
      minHeight: 105,
      borderWidth: 1,
      borderColor: '#E8E8E8',
      borderRadius: 13,
      padding: 15,
      marginBottom: 10,
      justifyContent: 'center',
    },
  
    categoryIcon: {
      width: 42,
      height: 42,
      borderRadius: 10,
      backgroundColor: '#E8EDFF',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
  
    categoryTitle: {
      fontSize: 15,
      fontWeight: '600',
      color: '#222',
    },
  
    /* PERGUNTAS */
  
    questionsContainer: {
      marginBottom: 25,
    },
  
    question: {
      borderWidth: 1,
      borderColor: '#E7E7E7',
      borderRadius: 12,
      padding: 17,
      marginBottom: 10,
    },
  
    questionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  
    questionText: {
      flex: 1,
      paddingRight: 10,
      fontSize: 15,
      fontWeight: '600',
      color: '#222',
      lineHeight: 21,
    },
  
    answer: {
      marginTop: 13,
      paddingTop: 13,
      borderTopWidth: 1,
      borderTopColor: '#EEEEEE',
      fontSize: 14,
      lineHeight: 21,
      color: '#666',
    },
  
    /* SEM RESULTADO */
  
    noResults: {
      alignItems: 'center',
      paddingVertical: 30,
    },
  
    noResultsTitle: {
      marginTop: 10,
      fontSize: 16,
      fontWeight: '600',
      color: '#555',
    },
  
    noResultsText: {
      marginTop: 5,
      fontSize: 14,
      color: '#999',
      textAlign: 'center',
    },
  
    /* SUPORTE */
  
    support: {
      borderWidth: 1,
      borderColor: '#E5E5E5',
      borderRadius: 14,
      padding: 18,
      flexDirection: 'row',
      alignItems: 'center',
    },
  
    supportIcon: {
      width: 50,
      height: 50,
      borderRadius: 12,
      backgroundColor: '#E8EDFF',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
    },
  
    supportInfo: {
      flex: 1,
    },
  
    supportTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: '#222',
      marginBottom: 5,
    },
  
    supportDescription: {
      fontSize: 14,
      color: '#777',
      lineHeight: 19,
    },
  
    supportButton: {
      height: 52,
      backgroundColor: '#3155D9',
      borderRadius: 12,
      marginTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
  
    supportButtonText: {
      marginLeft: 9,
      fontSize: 15,
      fontWeight: '600',
      color: '#fff',
    },
  
    /* INFORMAÇÃO */
  
    info: {
      marginTop: 20,
      paddingHorizontal: 5,
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
  
    infoText: {
      flex: 1,
      marginLeft: 8,
      fontSize: 13,
      lineHeight: 19,
      color: '#888',
    },
  
  });