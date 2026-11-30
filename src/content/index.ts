import type { Topic } from './types'
import { unit1 } from './unit1'
import { unit2 } from './unit2'
import { unit3 } from './unit3'
import { unit4 } from './unit4'
import { unit5a } from './unit5a'
import { unit5b } from './unit5b'
import { unit6 } from './unit6'
import { unit7 } from './unit7'

export const TOPICS: Topic[] = [...unit1, ...unit2, ...unit3, ...unit4, ...unit5a, ...unit5b, ...unit6, ...unit7]

export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]))

export const topicsOfUnit = (n: number) => TOPICS.filter((t) => t.unit === n)

export { UNITS, SYLLABUS, TOTAL_CFU } from './syllabus'
export type * from './types'
