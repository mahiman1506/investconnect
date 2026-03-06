import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export const getUsers = async () => {
  try {
    const [userSnap, profileSnap] = await Promise.all([
      getDocs(collection(db, "user")),
      getDocs(collection(db, "profile")),
    ]);
    return {
      user: userSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      profile: profileSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    };
  } catch (error) {
    console.error("Error Featching user", error);
    return [];
  }
};
