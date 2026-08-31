import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Chip from '@mui/material/Chip'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { light } from '@mui/material/styles/createPalette'
import { addOrRemove } from '../features/savedRecipes/savedRecipes'
import { RecipiType } from '../types/Recipe'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../store'
import { useNavigate } from 'react-router-dom'


type productCardProp = {
  recipi : RecipiType   
}



export default function ProductCard({recipi} : productCardProp) {
  const dispatch = useDispatch()
  const navigate = useNavigate();

  function handleSave () {
    dispatch(addOrRemove(recipi));
  }

  function handleLearnMore () {
    navigate("/recipe", { state: recipi})
  }
  const savedRecipes: RecipiType[] = useSelector((state: RootState) => state.saved_recipes.savedRecipes);
  const isSaved = savedRecipes.some((item) => item.id === recipi.id)

  return (
    <Card sx={{ maxWidth: 375, position: 'relative', minWidth: 375}}>
      <Chip
        label={recipi.difficulty}
        size="small"
        color="primary"
        sx={{
          position: 'absolute',
          top: 12,
          right: 12,
          zIndex: 1,
        }}
      />
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={recipi.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {recipi.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <div
            style={{
              display: 'flex',
              listStyle: 'none',
              gap : '10px',
              flexWrap: 'wrap',
              justifyContent: 'space-evenly',
              margin: 'auto'
            }}
          >
            {
              recipi.mealType.map((item : any) => <li key={item.id}>{item}</li>)
            }
          </div>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={handleSave}>{isSaved ? "SAVED" : "SAVE"}</Button>
        <Button size="small" onClick={handleLearnMore}>Learn More</Button>
      </CardActions>
    </Card>
  )
}
