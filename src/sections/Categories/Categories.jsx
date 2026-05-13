import CategoryCard from '@/components/CategoryCard'
import Grid from '@/components/Grid'
import Section from '@/layouts/Section'
import categories from './data'

export default () => {
  return (
    <Section
      title="Categories"
      titleId="categories"
      linkLabel="View All Categories"
    >
      <Grid columns={6}>
        {categories.map((category, index) => (
          <CategoryCard {...category} key={index} />
        ))}
      </Grid>
    </Section>
  )
}
