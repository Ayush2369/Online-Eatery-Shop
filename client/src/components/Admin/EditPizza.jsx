import React, { useState, useEffect } from "react";
import { Form, Row, Col, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getPizzaById, updatePizza } from "../../actions/pizzaAction";
import Loader from "./../Loader";
import Error from "./../Error";

const EditPizza = ({ match }) => {
  const [name, setname] = useState("");
  const [smallPrice, setsmallPrice] = useState("");
  const [mediumPrice, setmediumPrice] = useState("");
  const [largePrice, setlargePrice] = useState(""); // ✅ Fixed state name
  const [image, setimage] = useState("");
  const [description, setdescription] = useState("");
  const [category, setcategory] = useState("");

  const dispatch = useDispatch();
  const getPizzaByState = useSelector((state) => state.getPizzaByIdReducer);
  const { error, pizza } = getPizzaByState;
  const updatePizzaState = useSelector((state) => state.updatePizzaByIdReducer);
  const { updateloading } = updatePizzaState;

  useEffect(() => {
    if (pizza) {
      if (pizza._id === match.params.pizzaId) {
        setname(pizza.name);
        setdescription(pizza.description);
        setcategory(pizza.category);
        setimage(pizza.image);
        setsmallPrice(pizza.prices.small); // ✅ Fixed indexing
        setmediumPrice(pizza.prices.medium); // ✅ Fixed indexing
        setlargePrice(pizza.prices.large); // ✅ Fixed indexing
      } else {
        dispatch(getPizzaById(match.params.pizzaId));
      }
    } else {
      dispatch(getPizzaById(match.params.pizzaId));
    }
  }, [pizza, dispatch, match.params.pizzaId]);

  const submitForm = (e) => {
    e.preventDefault();
    const updatedPizza = {
      _id: match.params.pizzaId,
      name,
      image,
      description,
      category,
      prices: {
        small: smallPrice,
        medium: mediumPrice,
        large: largePrice, // ✅ Fixed key name
      },
    };
    dispatch(updatePizza(updatedPizza));
  };

  return (
    <div>
      {updateloading && <Loader />}
      {error && <Error error="Edit pizza error" />}
      <Form onSubmit={submitForm} className="bg-light p-4">
        <Row className="mb-3">
          <Form.Group as={Col} controlId="formGridEmail">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setname(e.target.value)}
              placeholder="Enter name"
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="formGridSmallPrice">
            <Form.Label>Small Price</Form.Label>
            <Form.Control
              type="number"
              value={smallPrice}
              onChange={(e) => setsmallPrice(e.target.value)}
              placeholder="Enter Small Price"
            />
          </Form.Group>

          <Form.Group as={Col} controlId="formGridMediumPrice">
            <Form.Label>Medium Price</Form.Label>
            <Form.Control
              type="number"
              value={mediumPrice}
              onChange={(e) => setmediumPrice(e.target.value)}
              placeholder="Enter Medium Price"
            />
          </Form.Group>

          <Form.Group as={Col} controlId="formGridLargePrice">
            <Form.Label>Large Price</Form.Label>
            <Form.Control
              type="number"
              value={largePrice}
              onChange={(e) => setlargePrice(e.target.value)}
              placeholder="Enter Large Price"
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="formGridImage">
            <Form.Label>Image</Form.Label>
            <Form.Control
              type="text"
              value={image}
              onChange={(e) => setimage(e.target.value)}
              placeholder="Add Image URL"
            />
          </Form.Group>
        </Row>

        <Form.Group className="mb-3" controlId="formGridDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setdescription(e.target.value)}
            placeholder="Enter Description"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formGridCategory">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            value={category}
            onChange={(e) => setcategory(e.target.value)}
            placeholder="Enter Category"
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Update Food
        </Button>
      </Form>
    </div>
  );
};

export default EditPizza;
