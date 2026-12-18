import { CARD_CREATE_DTO, CARD_UPDATE_DTO } from "./card.dto";
import { create_card_repository } from "./card.repository";

export const create_card_service = async (data: CARD_CREATE_DTO) => {
  const card = create_card_repository.create({ ...data });

  await create_card_repository.save(card);

  return card;
};


export const update_card_service = async (id: string | number, data: CARD_UPDATE_DTO) => {
  const card = await create_card_repository.findOne({ where: { id: id as any } });

  if (!card) {
    throw new Error("کارت مورد نظر یافت نشد");
  }

  Object.assign(card, data);

  await create_card_repository.save(card);

  return card;
};

export const get_all_cards_service = async () => {
  const cards = await create_card_repository.find();
  return cards;
};


