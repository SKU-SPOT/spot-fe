// spot-be의 programs.csv를 읽어 public/data/notices.json을 만든다.
// 사용법: npm run data -- [programs.csv 경로]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { parseCsv, toNoticeData } from '../src/data/convert.ts'

const DEFAULT_INPUT = '../spot-be/crawler/data/programs.csv'
const OUTPUT = 'public/data/notices.json'

const input = resolve(process.argv[2] ?? DEFAULT_INPUT)
const data = toNoticeData(parseCsv(readFileSync(input, 'utf8')))

mkdirSync(dirname(OUTPUT), { recursive: true })
writeFileSync(OUTPUT, JSON.stringify(data))
console.log(`${data.notices.length}건, 수집 ${data.collectedAt} → ${OUTPUT}`)
