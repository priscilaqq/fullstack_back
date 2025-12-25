import { connect } from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const connectDB = async () => {
  const URI_DB = process.env.URI_DB!

  if (!URI_DB) {
    console.error("❌ URI_DB no está definida en el .env")
    process.exit(1)
  }

  try {
    await connect(URI_DB)
    console.log("✅ Conectado a MongoDB con éxito!")
  } catch (e) {
    console.log("❌ Error al conectarse a MongoDB", e)
    process.exit(1)
  }
}

export default connectDB
