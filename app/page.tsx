import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import React from "react";

const Home = () => {
  return (
  <Container className="bg-shop_light_color">
    <h2 className="text-xl font-semibold">Toko Alkes</h2>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos, beatae magnam fugiat ad aliquam quidem, impedit repellendus ducimus atque necessitatibus voluptate aspernatur labore. Reprehenderit eaque repellat dolor hic, cum ea porro tempora optio error nemo itaque, nostrum fugiat laboriosam adipisci tempore dolores excepturi exercitationem rerum, ex vel blanditiis necessitatibus sapiente?</p>
    <Button>Keranjang</Button>
    </Container>
  );
};

export default Home;