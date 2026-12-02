export default defineEventHandler(() => {
  const config = useRuntimeConfig()
  return { badSecret: config.badSecret, goodSecret: config.goodSecret }
})
