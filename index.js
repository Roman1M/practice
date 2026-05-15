const axios = require("axios")
const cheerio = require("cheerio")

async function main() {
  try {
    const url = "https://www.sabor.hr/index.php/en/members-parliament/buric-majda-11-term"

    const response = await axios.get(url)
    const $ = cheerio.load(response.data)

    const nameBlock = $(".field-content h2")
      .filter((i, el) => $(el).text().includes("Majda")).first().text().trim()

    const name = nameBlock.split("(")[0].trim()

    const position = nameBlock
      .match(/\((.*?)\)/)?.[1] || ""

    const imageSrc = $(".image img").attr("src")

    const image = new URL(imageSrc, url).href

    const bioText = $(".zivotopis").text().trim()

    const birthDate = bioText
      .match(/Born on (.*?) in/)?.[1] || ""

    const startDate = $(".views-field-field-pocetak-mandata time").text().trim()
   

    const result = {
      name,
      position,
      image,
      birthDate,
      startDate,
      url
    }

    console.log(result)

  } catch (error) {
    console.log("ERROR:", error.message)
  }
}

main()