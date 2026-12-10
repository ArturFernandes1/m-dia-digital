import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

export default function HomeScreen() {
  const telas = [
    {
      id: 1,
      nome: 'Loja Corrente',
      playlist: 'Ofertas da Semana',
      image: require('../../assets/imgs/oferta-imperdivel.png'),
    },
    {
      id: 2,
      nome: 'Loja Corrente',
      playlist: 'Ofertas do dias dos Pais',
      image: require('../../assets/imgs/super-fim-mes.png'),
    },
    {
      id: 3,
      nome: 'Loja Corrente',
      playlist: 'Semana da Páscoa',
      image: require('../../assets/imgs/oferta-imperdivel.png'),
    },
    {
      id: 4,
      nome: 'Loja Sá Leitão',
      playlist: 'Semana da Páscoa',
      image: require('../../assets/imgs/super-fim-mes.png'),
    },
    {
      id: 5,
      nome: 'Loja Tabajara',
      playlist: 'Semana da Páscoa',
      image: require('../../assets/imgs/super-fim-mes.png'),
    }
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Olá, Artur Dantas</Text>
            <Text style={styles.subtitle}>
              Gerencia suas telas e conteúdos
            </Text>
          </View>
        </View>

        {/* CARD DO PLANO */}
        <View style={styles.planCard}>

          <View style={styles.planHeader}>
            <Text style={styles.planTitle}>
              Plano profissional
            </Text>

            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>
                Ativo
              </Text>
            </View>
          </View>

          <View style={styles.planContent}>

            <View>
              <View style={styles.planNumberRow}>
                <Text style={styles.planNumber}>
                6 / 10
                </Text>

                <Text style={styles.planDescription}>
                  Telas utilizadas
                </Text>
              </View>

              {/* PROGRESSO */}
              <View style={styles.progressRow}>
                <View style={styles.progressBackground}>
                  <View style={styles.progress} />
                </View>

                <Text style={styles.progressText}>
                  60%
                </Text>
              </View>

              <View style={styles.nextPayment}>
                <Ionicons
                  name="desktop-outline"
                  size={20}
                  color="#fff"
                />

                <Text style={styles.nextPaymentText}>
                  Próximo ciclo: 20/10/2026
                </Text>
              </View>
            </View>

            {/* ÍCONE DA TV */}
            <View style={styles.tvContainer}>
              <Image
                source={require('../../assets/icons/monitor-white.png')}
                style={styles.tvIcon}
                resizeMode="contain"
              />
            </View>

          </View>
        </View>

        {/* RESUMO */}
        <Text style={styles.sectionTitle}>
          Resumo rápido
        </Text>

      <View style={styles.summaryContainer}>

          <SummaryCard
            icon={require('../../assets/icons/monitor2.png')}
            value="5"
            label="Telas"
            color="#e2b45e"
          />

          <SummaryCard
            icon={require('../../assets/icons/imagens.png')}
            value="20"
            label="Imagens"
            color="#aaec9a"
          />

          <SummaryCard
            icon={require('../../assets/icons/playlist2.png')}
            value="3"
            label="Playlist"
            color="#78beec"
          />

          <SummaryCard
            icon={require('../../assets/icons/schedule.png')}
            value="2"
            label="Agendamentos"
            color="#dbaaf1"
          />

        </View>
        {/* TELAS ATIVAS */}
        <Text style={styles.sectionTitle}>
          Telas ativas
        </Text>

        <ScrollView
          style={styles.screensContainer}
          contentContainerStyle={styles.screensContent}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
        >
          {telas.map((tela) => (
            <ScreenItem
              key={tela.id}
              nome={tela.nome}
              playlist={tela.playlist}
              image={tela.image}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}


/* =========================================================
   COMPONENTE - CARD DE RESUMO
========================================================= */

function SummaryCard({
  icon,
  value,
  label,
  color = '#EAEAEA',
}: {
  icon: ImageSourcePropType;
  value: string;
  label: string;
  color?: string;
}) {
  return (
    <View style={[styles.summaryCard, { backgroundColor: color }]}>

      <Image
        source={icon}
        style={styles.summaryIcon}
        resizeMode="contain"
      />

      <Text style={styles.summaryValue}>
        {value}
      </Text>

      <Text style={styles.summaryLabel}>
        {label}
      </Text>

    </View>
  );
}


/* =========================================================
   COMPONENTE - TELA ATIVA
========================================================= */

function ScreenItem({
  nome,
  playlist,
  image,
}: {
  nome: string;
  playlist: string;
  image: ImageSourcePropType;
}) {
  return (
    <View style={styles.screenItem}>

      {/* MINIATURA */}
      <Image
        source={image}
        style={styles.thumbnail}
        resizeMode="cover"
      />

      {/* INFORMAÇÕES */}
      <View style={styles.screenInfo}>

        <Text style={styles.screenName}>
          {nome}
        </Text>

        <View style={styles.onlineRow}>

          <View style={styles.onlineDot} />

          <Text style={styles.onlineText}>
            Online
          </Text>

        </View>

        <Text style={styles.playlistText}>
          Playlist: {playlist}
        </Text>

      </View>

    </View>
  );
}


/* =========================================================
   COMPONENTE - MENU INFERIOR
========================================================= */




/* =========================================================
   ESTILOS
========================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  content: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 35,
    paddingBottom: 20,
  },

  /* HEADER */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  headerText: {
    marginLeft: 10,
  },

  greeting: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  subtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 1,
  },

  /* PLANO */

  planCard: {
    backgroundColor: '#3037B8',
    height: 130,
    borderRadius: 12,
    padding: 15,
    marginBottom: 25,
    
  },

  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  planTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },

  activeBadge: {
    backgroundColor: '#2FC75A',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 10,
  },

  activeBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },

  planContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 9,
  },

  planNumberRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },

  planNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  planDescription: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 5,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  progressBackground: {
    width: 175,
    height: 7,
    backgroundColor: '#565CC8',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progress: {
    width: '75%',
    height: '100%',
    backgroundColor: '#5BE06F',
    borderRadius: 10,
  },

  progressText: {
    color: '#ddd',
    fontSize: 8,
    marginLeft: 5,
  },

  nextPayment: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  nextPaymentText: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 4,
  },

  tvContainer: {
    marginRight: 2,
  },

  tvIcon: {
    width: 70,
    height: 70,
  },

  /* SEÇÕES */

  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
    marginBottom: 9,
  },

  /* RESUMO */

  summaryContainer: {
    padding: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  summaryCard: {
    width: '24.25%',
    backgroundColor: '#529cce',
    height: 110,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryIcon: {
    width: 38,
    height: 38,
  },

  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginTop: 6,
  },

  summaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#222',
    marginTop: 4,
  },

  /* TELAS */

  screensContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ebebeb',
    borderRadius: 7,
    overflow: 'hidden',
  },

  screensContent: {
    flexGrow: 1,
  },

  screenItem: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eceef1',
   
  },

  thumbnail: {
    width: 90,
    height: 74,
    backgroundColor: '#b6b4b5',
    borderRadius: 5,
  },

  screenInfo: {
    
    gap: 6,
    marginLeft: 15,
    flex: 1,
  },

  screenName: {
    fontSize: 16,
    marginTop: 2,
    fontWeight: '700',
    color: '#222',
  },

  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#20C94D',
  },

  onlineText: {
    fontSize: 12,
    color: '#20C94D',
    marginLeft: 3,
  },

  playlistText: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },

});