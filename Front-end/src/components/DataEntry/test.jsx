// import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { Breadcrumb, Button, Modal } from "flowbite-react";
// import React, { useState } from "react";

// export default function Test() {
//   const [open, setOpen] = useState(false);
//   const [message, setMessage] = useState('Not submited')
//   const handelChangeAccept = () => {
//     setMessage('Submited')
//     onClose()
//   }
//   const handelChangeCancel = () => {
//     setMessage('Not submited')
//     onClose()
//   }
//     const onClick = () => {
//       setOpen((open) => open = true)
//     }

//     const onClose = () => {
//       setOpen((open) => open = false)
//   }

 
//   return (
//     <>
//   <Button onClick={onClick}>
//     Toggle modal
//   </Button>
//   <Modal
//     show={open}
//     size="md"
//     popup={true}
//     onClose={onClose}
//   >
//     <Modal.Header />
//     <Modal.Body>
//       <div className="text-center">
//         <FontAwesomeIcon icon={faCircleExclamation} className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
//         <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
//           Are you sure you want to delete this product?
//         </h3>
//         <div className="flex justify-center gap-4">
//           <Button
//             color="failure"
//             onClick={handelChangeAccept}
//           >
//             Yes, I'm sure
//           </Button>
//           <Button
//             color="gray"
//             onClick={handelChangeCancel}
//           >
//             No, cancel
//           </Button>
//         </div>
//       </div>
//     </Modal.Body>
//       </Modal>
//       <h1>{ message }</h1>
//     </>
//   );
// }
