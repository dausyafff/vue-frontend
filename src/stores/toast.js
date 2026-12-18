import {ref} from "vue";
import {defineStore} from "pinia";

export const useToastStore = defineStore("toast", () => {
  const message = ref("");
  const type = ref("success");
  const timer = null;

  
})