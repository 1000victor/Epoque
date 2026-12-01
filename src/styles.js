import { StyleSheet } from "react-native";
import { useFonts, Caveat_400Regular } from "@expo-google-fonts/caveat";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // backgroundColor: "#eee",
    paddingBottom: 30,
    paddingTop: 10,
    justifyContent: "space-between",
    backgroundColor: "rgb(3, 3, 3)",
  },
  dayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dayContainer: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginTop: 10,
  },
  dayText: {
    fontSize: 12,
  },
  eventDayText: {
    fontSize: 12,
    fontWeight: "bold",
    fontSize: 16,
  },
  eventText: {
    fontSize: 12,
    color: "",
    fontWeight: "bold",
  },
  listStyle: {
    marginVertical: 10,
    maxHeight: 140,
  },
  imageContainer: {
    marginRight: 5,
    aspectRatio: 3 / 4,
    width: "100%",
    height: "100%",
    flex: 1,
    borderRadius: 8,
    backgroundColor: "#ccc",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
    resizeMode: "cover",
  },
  textinput: {
    backgroundColor: "rgba(160, 160, 160, 0.35)",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    textAlignVertical: "top",
    fontSize: 14,
    color: "#eee",
  },
  map: {
    width: "100%",
    height: 200,
  },
  buttonContainer: {
    padding: 5,
    borderColor: "rgba(255,255,255,0.27)",
    borderWidth: 1,
    color: "white",
    borderRadius: 40,
    backgroundColor: "rgba(0,0,0,0.27)",
    width: 200,
    alignSelf: "center",
  },
  todayBorder: { borderColor: "#007AFF", borderWidth: 3 },
  imageCollectionLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
  },
  collectionImage: {
    flex: 1,
    height: "100%",
  },
  dayCard: {
    backgroundColor: "#555",
    borderRadius: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  cardBlackBar: {
    paddingHorizontal: 3,
    paddingVertical: 3,
    minHeight: 40,
    backgroundColor: "#242424bd",
  },
  cardText: {
    color: "#ccc",
  },
  regularDayCard: {
    flex: 1,
    aspectRatio: 1,
    height: 120,
  },
  saturdayDayCard: {
    height: 140,
  },
  iosModalDim: {
    flex: 1,
    backgroundColor: "#00000099",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  iosModalCard: {
    backgroundColor: "#24163b",
    borderRadius: 16,
    padding: 16,
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffffff33",
  },
  navArrow: {
    position: "absolute",
    top: "54%",
    backgroundColor: "#242424bd",
    padding: 10,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  navArrowText: {
    textAlign: "center",
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: -2,
  },
  dateRangeText: {
    color: "white",
    textAlign: "center",
    padding: 7,
    fontWeight: "bold",
  },
  scrollContent: {
    gap: 16,
    paddingBottom: 60,
  },

  section: {
    backgroundColor: "rgba(27, 27, 27, 0.85)",
    borderRadius: 18,
    padding: 15,
    gap: 12,
  },

  sectionp: {
    backgroundColor: "rgba(108, 252, 111, 0.85)",
    borderRadius: 18,
    padding: 15,
    gap: 12,
  },

  sectiono: {
    backgroundColor: "rgba(94, 61, 255, 0.85)",
    borderRadius: 18,
    padding: 15,
    gap: 12,
  },
  /* Section */
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  sectionSubtitle: {
    color: "white",
    fontSize: 13,
  },

  sectionInput: {
    backgroundColor: "rgba(160, 160, 160, 0.35)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.10)",
    borderRadius: 12,
    padding: 12,
    color: "#eee",
    fontSize: 14,
  },

  sectionMap: {
    borderRadius: 12,
    overflow: "hidden",
  },
});
export default styles;
