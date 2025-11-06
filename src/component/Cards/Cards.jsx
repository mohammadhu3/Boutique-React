import{useContext} from "react";
import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import BoutiqueContext from "../../context/BoutiqueContext";
import './Cards.css'



const style = {
  styleCard: { width: "100%",  minHeight:740 },
  styleCardMedia: { height: 650 }
}

function Cards(props) {
  const boutiqueContext = useContext(BoutiqueContext);

  console.log(boutiqueContext)
  return (
    <div className="maCard">
      <Card sx={style.styleCard}>
        <CardMedia
          sx={style.styleCardMedia}
          component="img"
          title="green iguana"
          height="200"
          image={props.costume.url}
        />
        <CardContent sx={{ display: "flex", flexDirection: "column" }}>
          <Typography gutterBottom variant="h5" 
          component="div">
            {props.costume.name}
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            qte: {props.costume.qte}
            <br />
            
            <br />
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {props.costume.description}
          </Typography>
          Prix: {props.costume.price}
        </CardContent>
        <CardActions>
          <Button 
          disabled ={props.costume.qte === 0 ?  true : false }
          size="small"
           onClick={() => boutiqueContext.addCart(props.costume.id)}>BUY NOW</Button>
        </CardActions>
      </Card>
    </div>
  );
}
export default Cards;
