import 'react-native-url-polyfill/auto'
import { Client, Account, Avatars, Databases } from 'react-native-appwrite'

export const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6b157866002854552255')
  .setPlatform('com.ramiro.shelfie')

export const account = new Account(client)
export const avatars = new Avatars(client)
export const databases = new Databases(client)