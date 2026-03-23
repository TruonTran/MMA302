import axios from "axios";
import { API_URL } from "@env";

export const getOrigami = async () => {
    const res = await axios.get(API_URL);
    return res.data;
};