import React from 'react'
import { useState } from 'react'

const Cell = ({filled, onClick, isDisabled}) => {
    return (
        <button type='button' onClick={onClick} disabled={isDisabled}
        className={filled ? 'cell cell-activated' : 'cell'} />
    )
}

const GridLight = () => {

    const [order, setOrder] = useState([]);
    const [isDeactivating, setDeactivating] = useState(true);

    const config = [
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1]
    ]

    const handleDeactiveCell = () => {

        const timer = setInterval(() => {
            setOrder((origOrder) => {
                const newOrder = origOrder.slice();
                newOrder.pop();

                if(newOrder.length === 0) {
                    clearInterval(timer);
                    setDeactivating(false);
                }

                return newOrder;
            })          
        }, 400);
    }

    const handleActivateCell = (index) => {
        const newOrder = [...order, index];
        setOrder(newOrder);

        //deactive 

        if(newOrder.length === config.flat(1).filter(Boolean).length) {
            handleDeactiveCell();
        }
    }

  return (
    <div className='container'>
        <div className="grid" style={{
            gridTemplateColumns: `repeat(${config[0].length}, 1fr)`
        }}>
            {config.flat(1).map((value, index) => {
                return value ?  <Cell key={index} filled={order.includes(index)} onClick={() => handleActivateCell(index)}  disable={order.includes(index) || isDeactivating}/> : <span/>
            })}
        </div>
    </div>
  )
}

export default GridLight
