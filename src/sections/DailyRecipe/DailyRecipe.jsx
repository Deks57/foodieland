import Grid from '@/components/Grid'
import RecipeCard from '@/components/RecipeCard'
import Section from '@/layouts/Section'
import items from './data.json'

export default () => {
  return (
    <Section
      title="Try this delicious recipe to make your day"
      titleId="daily-recipe"
      description="Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim "
    >
      <Grid columns={4}>
        {items.map((item) => {
          const { type, ...rest } = item

          return (
            <RecipeCard
              {...rest}
              key={item.title}
              mode="transparent"
              titleExtraClassName="h6"
            />
          )
        })}
      </Grid>
    </Section>
  )
}
