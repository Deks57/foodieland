import Tags from '@/components/Tags'
import clsx from 'clsx'
import { Image } from 'minista'
import Icon from '../Icon'
import './RecipeCard.scss'

export default (props) => {
  const {
    title,
    titleExtraClassName = 'h4',
    tags = [],
    imgSrc,
    isLiked,
    mode = '',
  } = props

  const likeButtonTitle = isLiked ? 'Dislike' : 'Like'

  return (
    <article className={clsx('recipe-card', mode && `recipe-card--${mode}`)}>
      <a href="/" className="recipe-card__link">
        <Image className="recipe-card__image" src={imgSrc} />
        <h3 className={clsx('recipe-card__title', titleExtraClassName)}>
          {title}
        </h3>
        <Tags className="recipe-card__tags" items={tags} />
      </a>
      <button
        className={clsx('recipe-card__like-button', isLiked && 'is-liked')}
        type="button"
        aria-label={likeButtonTitle}
        title={likeButtonTitle}
      >
        <Icon name="heart" hasFill />
      </button>
    </article>
  )
}
