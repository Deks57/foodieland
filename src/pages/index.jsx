import Banner from '@/sections/Banner'
import Categories from '@/sections/Categories'
import DailyRecipe from '@/sections/DailyRecipe'
import Hero from '@/sections/Hero'
import InstagramView from '@/sections/InstagramView'
import Recipes from '@/sections/Recipes'
import Subscribe from '@/sections/Subscribe'

export const metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <Hero />
      <Categories />
      <Recipes />
      <Banner />
      <InstagramView />
      <DailyRecipe />
      <Subscribe />
    </>
  )
}
