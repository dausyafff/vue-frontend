import {ref} from "vue";
import {defineStore} from "pinia";

export const useToastStore = defineStore("toast", () => {
  const message = ref("");
  const type = ref("success");
  let timer = null;

  function show(text, kind = "success") {
    message.value = text
    type.value = kind
    clearTimeout(timer)
    timer = setTimeout(() => (message.value = ""), 3000)
  }

  return {message, type, show}
})